package com.example.service;

import com.example.dto.RescuerDistanceDto;
import com.example.model.Rescuer;
import com.example.repository.RescuerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class RescuerService {

    @Autowired
    private RescuerRepository rescuerRepository;

    @Cacheable(value = "allRescuers")
    public List<Rescuer> getAllRescuers() {
        return rescuerRepository.findAll();
    }

   
    @Transactional
    @CacheEvict(value = "rescuers", allEntries = true)
    public Rescuer saveRescuer(Rescuer rescuer) {
        return rescuerRepository.save(rescuer);
    }

    @Cacheable(value = "rescuers", key = "#pageable.pageNumber + '-' + #pageable.pageSize")
    public Page<Rescuer> getAllRescuers(Pageable pageable) {
        return rescuerRepository.findAll(pageable);
    }

   
    @Cacheable(value = "rescuer", key = "#id")
    public Optional<Rescuer> getRescuerById(Long id) {
        return rescuerRepository.findById(id);
    }

    
    @Transactional
    @CacheEvict(value = { "rescuer", "rescuers", "nearbyRescuers" }, allEntries = true)
    public Optional<Rescuer> updateRescuer(Long id, Rescuer rescuerDetails) {
        return rescuerRepository.findById(id).map(rescuer -> {
            if (rescuerDetails.getName() != null)
                rescuer.setName(rescuerDetails.getName());
            if (rescuerDetails.getContact() != null)
                rescuer.setContact(rescuerDetails.getContact());
            if (rescuerDetails.getLatitude() != null)
                rescuer.setLatitude(rescuerDetails.getLatitude());
            if (rescuerDetails.getLongitude() != null)
                rescuer.setLongitude(rescuerDetails.getLongitude());
            if (rescuerDetails.getAddress() != null)
                rescuer.setAddress(rescuerDetails.getAddress());
            if (rescuerDetails.getAvailable() != null)
                rescuer.setAvailable(rescuerDetails.getAvailable());
            return rescuerRepository.save(rescuer);
        });
    }

  
    @Transactional
    @CacheEvict(value = { "rescuer", "rescuers", "nearbyRescuers" }, allEntries = true)
    public boolean deleteRescuer(Long id) {
        return rescuerRepository.findById(id).map(rescuer -> {
            rescuerRepository.delete(rescuer);
            return true;
        }).orElse(false);
    }

   
    @Cacheable(value = "nearbyRescuers", key = "#lat + '-' + #lon + '-' + #radiusKm + '-' + #onlyAvailable", unless = "#result.size() == 0")
    public List<RescuerDistanceDto> findNearbyRescuers(double lat, double lon,
            double radiusKm, boolean onlyAvailable) {
        List<RescuerDistanceDto> all = rescuerRepository.findAllRescuersWithDistance(lat, lon);

        return all.stream()
                .filter(r -> !onlyAvailable || Boolean.TRUE.equals(r.getRescuer().getAvailable()))
                .filter(r -> r.getDistance() <= radiusKm)
                .sorted(Comparator.comparingDouble(RescuerDistanceDto::getDistance))
                .limit(50) 
                .collect(Collectors.toList());
    }

   
    @Transactional
    @CacheEvict(value = { "rescuer", "rescuers", "nearbyRescuers" }, allEntries = true)
    public void updateRescuerAvailability(Long id, boolean available) {
        rescuerRepository.findById(id).ifPresent(rescuer -> {
            rescuer.setAvailable(available);
            rescuerRepository.save(rescuer);
        });
    }

    @Cacheable(value = "rescuerStats", key = "'availableCount'")
    public long countAvailableRescuers() {
        return rescuerRepository.countAvailableApprovedRescuers();
    }

   
    @Transactional
    @CacheEvict(value = { "rescuer", "rescuers", "nearbyRescuers" }, allEntries = true)
    public Optional<Boolean> updateLocationIfMoved(Long id, Double latitude, Double longitude, double thresholdMeters) {
        return rescuerRepository.findById(id).map(rescuer -> {
            Double curLat = rescuer.getLatitude();
            Double curLon = rescuer.getLongitude();
            boolean shouldUpdate = false;

            if (curLat == null || curLon == null) {
               
                shouldUpdate = true;
            } else {
                double distMeters = haversineDistanceMeters(curLat, curLon, latitude, longitude);
                if (distMeters >= thresholdMeters) {
                    shouldUpdate = true;
                }
            }

            if (shouldUpdate) {
                rescuer.setLatitude(latitude);
                rescuer.setLongitude(longitude);
                rescuerRepository.save(rescuer);
                return true;
            }

            return false;
        });
    }

  private double haversineDistanceMeters(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371000; 
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                        * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}