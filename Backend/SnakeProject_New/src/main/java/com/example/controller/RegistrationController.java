// ============= RegistrationController.java =============
package com.example.controller;

import com.example.model.Hospital;
import com.example.model.Rescuer;
import com.example.model.ApprovalStatus;
import com.example.repository.HospitalRepository;
import com.example.repository.RescuerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/register")
public class RegistrationController {

    @Autowired
    private HospitalRepository hospitalRepository;

    @Autowired
    private RescuerRepository rescuerRepository;

 
    @PostMapping("/hospital")
    public ResponseEntity<Map<String, Object>> registerHospital(@RequestBody Hospital hospital) {
        hospital.setStatus(ApprovalStatus.PENDING);
        hospital.setRegistrationDate(LocalDateTime.now());
        Hospital saved = hospitalRepository.save(hospital);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Hospital registration submitted successfully. Awaiting admin approval.");
        response.put("id", saved.getId());
        response.put("status", saved.getStatus());

        return ResponseEntity.ok(response);
    }

 
    @PostMapping("/rescuer")
    public ResponseEntity<Map<String, Object>> registerRescuer(@RequestBody Rescuer rescuer) {
        rescuer.setStatus(ApprovalStatus.PENDING);
        rescuer.setRegistrationDate(LocalDateTime.now());
        Rescuer saved = rescuerRepository.save(rescuer);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Rescuer registration submitted successfully. Awaiting admin approval.");
        response.put("id", saved.getId());
        response.put("status", saved.getStatus());

        return ResponseEntity.ok(response);
    }

    
    @GetMapping("/hospital/{id}/status")
    public ResponseEntity<Map<String, Object>> checkHospitalStatus(@PathVariable Long id) {
        return hospitalRepository.findById(id)
                .map(hospital -> {
                    Map<String, Object> response = new HashMap<>();
                    response.put("id", hospital.getId());
                    response.put("name", hospital.getName());
                    response.put("status", hospital.getStatus());
                    response.put("registrationDate", hospital.getRegistrationDate());
                    response.put("rejectionReason", hospital.getRejectionReason() != null ? hospital.getRejectionReason() : "");
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }

  
    @GetMapping("/rescuer/{id}/status")
    public ResponseEntity<Map<String, Object>> checkRescuerStatus(@PathVariable Long id) {
        return rescuerRepository.findById(id)
                .map(rescuer -> {
                    Map<String, Object> response = new HashMap<>();
                    response.put("id", rescuer.getId());
                    response.put("name", rescuer.getName());
                    response.put("status", rescuer.getStatus());
                    response.put("registrationDate", rescuer.getRegistrationDate());
                    response.put("rejectionReason", rescuer.getRejectionReason() != null ? rescuer.getRejectionReason() : "");
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
