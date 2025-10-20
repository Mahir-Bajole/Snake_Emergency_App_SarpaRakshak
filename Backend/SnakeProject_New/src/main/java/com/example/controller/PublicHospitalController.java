package com.example.controller;

import com.example.dto.HospitalDistanceDto;
import com.example.model.Hospital;
import com.example.repository.HospitalRepository;
import com.example.service.HospitalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public/hospitals")
public class PublicHospitalController {

    @Autowired
    private HospitalRepository hospitalRepository;

    @Autowired
    HospitalService hospitalService;

   
    @GetMapping("/nearby")
    public ResponseEntity<List<HospitalDistanceDto>> getNearbyHospitals(
            @RequestParam double lat,
            @RequestParam double lon,
            @RequestParam(defaultValue = "10") double radiusKm,
            @RequestParam(required = false) Boolean hasAntivenom
    ) {
        List<HospitalDistanceDto> nearby = hospitalService.findNearbyHospitalsWithDistance(lat, lon, radiusKm, hasAntivenom);
        return ResponseEntity.ok(nearby);
    }

   
    @GetMapping("/with-antivenom")
    public ResponseEntity<List<Hospital>> getHospitalsWithAntivenom() {
        List<Hospital> hospitals = hospitalRepository.findApprovedHospitalsWithAntivenom();
        return ResponseEntity.ok(hospitals);
    }

   
    @GetMapping("/search")
    public ResponseEntity<List<Hospital>> searchHospitals(@RequestParam String query) {
        List<Hospital> hospitals = hospitalRepository.searchApprovedHospitals(query);
        return ResponseEntity.ok(hospitals);
    }

  
    @GetMapping("/{id}")
    public ResponseEntity<Hospital> getHospitalById(@PathVariable Long id) {
        return hospitalRepository.findById(id)
                .filter(h -> h.getStatus().equals(com.example.model.ApprovalStatus.APPROVED))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
