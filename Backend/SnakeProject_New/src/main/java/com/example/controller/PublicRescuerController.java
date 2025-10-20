package com.example.controller;

import com.example.dto.RescuerDistanceDto;
import com.example.model.Rescuer;
import com.example.repository.RescuerRepository;
import com.example.service.RescuerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public/rescuers")
public class PublicRescuerController {

    @Autowired
    private RescuerRepository rescuerRepository;

    @Autowired
    RescuerService rescuerService;

  
    @GetMapping
    public ResponseEntity<List<Rescuer>> getAllApprovedRescuers() {
        List<Rescuer> rescuers = rescuerRepository.findApprovedRescuers();
        return ResponseEntity.ok(rescuers);
    }

    @GetMapping("/nearby")
    public ResponseEntity<List<RescuerDistanceDto>> getNearbyRescuers(
            @RequestParam double lat,
            @RequestParam double lon,
            @RequestParam(defaultValue = "10") double radiusKm,
            @RequestParam(defaultValue = "true") boolean onlyAvailable
    ) {
        List<RescuerDistanceDto> nearby = rescuerService.findNearbyRescuers(lat, lon, radiusKm, onlyAvailable);
        return ResponseEntity.ok(nearby);
    }

 
    @GetMapping("/available")
    public ResponseEntity<List<Rescuer>> getAvailableRescuers() {
        List<Rescuer> rescuers = rescuerRepository.findApprovedAndAvailableRescuers();
        return ResponseEntity.ok(rescuers);
    }

   
    @GetMapping("/search")
    public ResponseEntity<List<Rescuer>> searchRescuers(@RequestParam String query) {
        List<Rescuer> rescuers = rescuerRepository.searchApprovedRescuers(query);
        return ResponseEntity.ok(rescuers);
    }


    @GetMapping("/{id}")
    public ResponseEntity<Rescuer> getRescuerById(@PathVariable Long id) {
        return rescuerRepository.findById(id)
                .filter(r -> r.getStatus().equals(com.example.model.ApprovalStatus.APPROVED))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @GetMapping("/count/available")
    public ResponseEntity<Long> countAvailableRescuers() {
        long count = rescuerRepository.countAvailableApprovedRescuers();
        return ResponseEntity.ok(count);
    }
}