package com.example.service;

import com.example.dto.HospitalDistanceDto;
import com.example.model.Hospital;
import com.example.model.ApprovalStatus;
import com.example.repository.HospitalRepository;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class HospitalService {

    @Autowired
    private HospitalRepository hospitalRepository;

    private final RestTemplate restTemplate = new RestTemplate();
    
    @org.springframework.beans.factory.annotation.Value("${app.osm.pending-threshold:50}")
    private int osmPendingThreshold;
    
    @org.springframework.beans.factory.annotation.Value("${app.osm.enabled:true}")
    private boolean osmEnabled;

    @org.springframework.beans.factory.annotation.Value("${app.osm.max-save-per-call:10}")
    private int osmMaxSavePerCall;


   
    public Hospital saveHospital(Hospital hospital) {
        return hospitalRepository.save(hospital);
    }

   
    public List<Hospital> getAllHospitals() {
        return hospitalRepository.findAll();
    }

    public Optional<Hospital> getHospitalById(Long id) {
        return hospitalRepository.findById(id);
    }


    public Optional<Hospital> updateHospital(Long id, Hospital hospitalDetails) {
        return hospitalRepository.findById(id).map(hospital -> {

            if (hospitalDetails.getName() != null) {
                hospital.setName(hospitalDetails.getName());
            }
            if (hospitalDetails.getAddress() != null) {
                hospital.setAddress(hospitalDetails.getAddress());
            }
            if (hospitalDetails.getLatitude() != null) {
                hospital.setLatitude(hospitalDetails.getLatitude());
            }
            if (hospitalDetails.getLongitude() != null) {
                hospital.setLongitude(hospitalDetails.getLongitude());
            }
            if (hospitalDetails.getHasAntivenom() != null) {
                hospital.setHasAntivenom(hospitalDetails.getHasAntivenom());
            }
            if (hospitalDetails.getContact() != null) {
                hospital.setContact(hospitalDetails.getContact());
            }

            return hospitalRepository.save(hospital);
        });
    }


    public boolean deleteHospital(Long id) {
        return hospitalRepository.findById(id).map(hospital -> {
            hospitalRepository.delete(hospital);
            return true;
        }).orElse(false);
    }

    public List<Hospital> getHospitalsWithAntivenom() {
        return hospitalRepository.findByHasAntivenomTrue();
    }

  
    public List<HospitalDistanceDto> findNearbyHospitalsFromDb(
            double userLat, double userLon, double radiusKm, Boolean hasAntivenom) {

        List<Hospital> hospitals;

        if (Boolean.TRUE.equals(hasAntivenom)) {
        
            hospitals = hospitalRepository.findByHasAntivenomTrue();
        } else {
     
            hospitals = hospitalRepository.findAll();
        }

        return hospitals.stream()
                .map(h -> new HospitalDistanceDto(
                        h.getId(),
                        h.getName(),
                        h.getAddress(),
                        h.getLatitude(),
                        h.getLongitude(),
                        h.getHasAntivenom(),
                        h.getContact(),
                        haversine(userLat, userLon, h.getLatitude(), h.getLongitude())
                ))
                .filter(h -> h.getDistanceKm() <= radiusKm)
                .sorted(Comparator.comparingDouble(HospitalDistanceDto::getDistanceKm))
                .collect(Collectors.toList());
    }


  
    public List<HospitalDistanceDto> findNearbyHospitalsWithDistance(double userLat, double userLon, double radiusKm, Boolean hasAntivenom) {
        List<HospitalDistanceDto> result = new ArrayList<>();

      
        List<Hospital> allHospitals = hospitalRepository.findApprovedHospitals();

      
        List<HospitalDistanceDto> fromDb = allHospitals.stream()
                .filter(h -> hasAntivenom == null || h.getHasAntivenom() == hasAntivenom)
                .map(h -> new HospitalDistanceDto(
                        h.getId(),
                        h.getName(),
                        h.getAddress(),
                        h.getLatitude(),
                        h.getLongitude(),
                        h.getHasAntivenom(),
                        h.getContact(),
                        haversine(userLat, userLon, h.getLatitude(), h.getLongitude())
                ))
                .filter(h -> h.getDistanceKm() <= radiusKm)
                .sorted(Comparator.comparingDouble(HospitalDistanceDto::getDistanceKm))
                .collect(Collectors.toList());

        if (!fromDb.isEmpty()) {
            System.out.println("Fetched APPROVED hospitals from DB: " + fromDb.size());
        } else {
            System.out.println("No APPROVED hospitals found in DB within radius.");
        }

        result.addAll(fromDb);

     
    long pendingCount = hospitalRepository.countByStatus(ApprovalStatus.PENDING);
        System.out.println("Current PENDING hospitals in DB: " + pendingCount);

        if (osmEnabled && result.size() < 10 && pendingCount < osmPendingThreshold) {
            List<HospitalDistanceDto> fromOSM = fetchFromOSM(userLat, userLon, radiusKm);
            System.out.println("Fetched hospitals from OSM: " + fromOSM.size());


            List<Hospital> allDbHospitals = hospitalRepository.findAll();

          
            Set<String> existingInDb = allDbHospitals.stream()
                    .map(h -> h.getName() + h.getLatitude() + h.getLongitude())
                    .collect(Collectors.toSet());

          
            Set<String> existingInResult = result.stream()
                    .map(h -> h.getName() + h.getLatitude() + h.getLongitude())
                    .collect(Collectors.toSet());

            int savedCount = 0;
            int savedThisCall = 0;
            for (HospitalDistanceDto h : fromOSM) {
                String hospitalKey = h.getName() + h.getLatitude() + h.getLongitude();

             
                if (!existingInResult.contains(hospitalKey)) {
                    result.add(h);

                 
                    if (!existingInDb.contains(hospitalKey)) {
                        Hospital hospital = new Hospital();
                        hospital.setName(h.getName());
                        hospital.setAddress(h.getAddress());
                        hospital.setLatitude(h.getLatitude());
                        hospital.setLongitude(h.getLongitude());
                        hospital.setHasAntivenom(false);
                        hospital.setContact(h.getContact());
                        hospital.setStatus(ApprovalStatus.PENDING);
                       
                        if (savedThisCall < osmMaxSavePerCall) {
                            hospitalRepository.save(hospital);
                            savedCount++;
                            savedThisCall++;
                        } else {
                           
                            System.out.println("OSM save cap reached for this request: " + osmMaxSavePerCall);
                        }
                        existingInDb.add(hospitalKey);
                    }
                }
            }
            System.out.println("Saved " + savedCount + " new OSM hospitals to DB as PENDING");
        } else if (result.size() < 10) {
            System.out.println("Skipping OSM fetch - too many PENDING hospitals (" + pendingCount + "). Admin approval needed.");
        }

       
        result.sort(Comparator.comparingDouble(HospitalDistanceDto::getDistanceKm));
        return result;
    }


    
    private List<HospitalDistanceDto> fetchFromOSM(double userLat, double userLon, double radiusKm) {
        List<HospitalDistanceDto> hospitals = new ArrayList<>();
        try {
            int radiusMeters = (int) (radiusKm * 1000);

            String query = "[out:json][timeout:25];" +
                    "node[\"amenity\"=\"hospital\"](around:" + radiusMeters + "," + userLat + "," + userLon + ");" +
                    "out body;";

            String url = "https://overpass-api.de/api/interpreter";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

            MultiValueMap<String, String> body = new LinkedMultiValueMap<>();
            body.add("data", query);

            HttpEntity<MultiValueMap<String, String>> requestEntity = new HttpEntity<>(body, headers);
            ResponseEntity<String> responseEntity = restTemplate.postForEntity(url, requestEntity, String.class);
            String response = responseEntity.getBody();

            JSONObject json = new JSONObject(response);
            JSONArray elements = json.getJSONArray("elements");

            for (int i = 0; i < elements.length(); i++) {
                JSONObject node = elements.getJSONObject(i);
                double lat = node.getDouble("lat");
                double lon = node.getDouble("lon");
                JSONObject tags = node.optJSONObject("tags");
                String name = tags != null ? tags.optString("name", "Unknown Hospital") : "Unknown Hospital";
                String address = tags != null ? tags.optString("addr:full", "") : "";

                hospitals.add(new HospitalDistanceDto(
                        null,
                        name,
                        address,
                        lat,
                        lon,
                        false,
                        "",
                        haversine(userLat, userLon, lat, lon)
                ));
            }

        } catch (Exception e) {
            System.err.println("Error fetching from OSM: " + e.getMessage());
            e.printStackTrace();
        }

        hospitals.sort(Comparator.comparingDouble(HospitalDistanceDto::getDistanceKm));
        return hospitals;
    }

   
    private double haversine(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; 
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                        Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}