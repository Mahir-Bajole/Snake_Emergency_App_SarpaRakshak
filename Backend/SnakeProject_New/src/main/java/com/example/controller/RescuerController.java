package com.example.controller;

import com.example.dto.RescuerDistanceDto;
import com.example.model.Rescuer;
import com.example.model.ApprovalStatus;
import com.example.service.RescuerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.context.SecurityContextHolder;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rescuer")
public class RescuerController {

    @Autowired
    private RescuerService rescuerService;

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerRescuer(@RequestBody Rescuer rescuer) {
        rescuer.setStatus(ApprovalStatus.PENDING);
        rescuer.setRegistrationDate(LocalDateTime.now());
        Rescuer saved = rescuerService.saveRescuer(rescuer);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Rescuer registration submitted. Awaiting approval.");
        response.put("id", saved.getId());
        response.put("status", saved.getStatus());
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public List<Rescuer> getAllRescuers() {
        return rescuerService.getAllRescuers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Rescuer> getRescuerById(@PathVariable Long id) {
        return rescuerService.getRescuerById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> checkStatus(@PathVariable Long id) {
        return rescuerService.getRescuerById(id).map(r -> {
            Map<String, Object> response = new HashMap<>();
            response.put("id", r.getId());
            response.put("name", r.getName());
            response.put("status", r.getStatus());
            response.put("registrationDate", r.getRegistrationDate());
            response.put("rejectionReason", r.getRejectionReason() != null ? r.getRejectionReason() : "");
            return ResponseEntity.ok(response);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/add")
    public Rescuer addRescuer(@RequestBody Rescuer rescuer) {
        return rescuerService.saveRescuer(rescuer);
    }

    @PutMapping("/{id}")
    public Rescuer updateRescuer(@PathVariable Long id, @RequestBody Rescuer rescuerDetails) {
        return rescuerService.updateRescuer(id, rescuerDetails)
                .orElseThrow(() -> new RuntimeException("Rescuer not found with id " + id));
    }

    @PutMapping("/{id}/location")
    public ResponseEntity<String> updateLocation(
            @PathVariable Long id,
            @RequestBody Map<String, Double> location) {
        Rescuer update = new Rescuer();
        update.setLatitude(location.get("latitude"));
        update.setLongitude(location.get("longitude"));

        return rescuerService.updateRescuer(id, update)
                .map(r -> ResponseEntity.ok("Location updated successfully"))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/location/check")
    public ResponseEntity<Map<String, Object>> updateLocationIfMoved(
            @PathVariable Long id,
            @RequestBody Map<String, Object> payload) {
        if (!payload.containsKey("latitude") || !payload.containsKey("longitude")) {
            return ResponseEntity.badRequest().body(Map.of("error", "latitude and longitude required"));
        }

        Double latitude = ((Number) payload.get("latitude")).doubleValue();
        Double longitude = ((Number) payload.get("longitude")).doubleValue();
        final double threshold;
        if (payload.containsKey("thresholdMeters")) {
            double tmp = 200.0;
            try {
                tmp = ((Number) payload.get("thresholdMeters")).doubleValue();
            } catch (Exception ignored) {
            }
            threshold = tmp;
        } else {
            threshold = 200.0;
        }

        String _subject = null;
        try {
            _subject = SecurityContextHolder.getContext().getAuthentication().getName();
        } catch (Exception ignored) {
        }
        final String subject = _subject;

        return rescuerService.getRescuerById(id).map(rescuer -> {

            if (subject != null && rescuer.getContact() != null) {
                String contact = rescuer.getContact();
                if (!subject.equals(contact) && !contact.contains(subject) && !subject.contains(contact)) {
                    return ResponseEntity.status(403).<Map<String, Object>>body(Map.of("error", "forbidden"));
                }
            }
            return rescuerService.updateLocationIfMoved(id, latitude, longitude, threshold)
                    .map(updated -> {
                        Map<String, Object> resp = new HashMap<>();
                        resp.put("updated", updated);
                        resp.put("id", id);
                        resp.put("latitude", latitude);
                        resp.put("longitude", longitude);
                        resp.put("thresholdMeters", threshold);
                        return ResponseEntity.ok(resp);
                    }).orElse(ResponseEntity.notFound().build());
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteRescuer(@PathVariable Long id) {
        boolean deleted = rescuerService.deleteRescuer(id);
        return deleted ? ResponseEntity.ok("Deleted successfully") : ResponseEntity.notFound().build();
    }

    @GetMapping("/nearby")
    public ResponseEntity<List<RescuerDistanceDto>> getNearbyRescuers(
            @RequestParam double latitude,
            @RequestParam double longitude,
            @RequestParam(defaultValue = "5") double radiusKm,
            @RequestParam(defaultValue = "true") boolean onlyAvailable) {

        List<RescuerDistanceDto> nearby = rescuerService.findNearbyRescuers(
                latitude, longitude, radiusKm, onlyAvailable);
        return ResponseEntity.ok(nearby);
    }
}
