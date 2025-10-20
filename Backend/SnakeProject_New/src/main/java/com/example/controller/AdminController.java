package com.example.controller;

import com.example.model.Hospital;
import com.example.model.Rescuer;
import com.example.model.ApprovalStatus;
import com.example.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

  
    @GetMapping("/hospitals/paginated")
    public ResponseEntity<Page<Hospital>> getHospitalsPaginated(
            @RequestParam(required = false) ApprovalStatus status,
            @PageableDefault(size = 20, sort = "registrationDate") Pageable pageable
    ) {
        return ResponseEntity.ok(adminService.getHospitalsByStatusPaginated(status, pageable));
    }

    @GetMapping("/hospitals")
    public ResponseEntity<List<Hospital>> getHospitals(
            @RequestParam(required = false) ApprovalStatus status
    ) {
        return ResponseEntity.ok(adminService.getHospitalsByStatus(status));
    }


    @PostMapping("/hospitals/{id}/approve")
    public ResponseEntity<String> approveHospital(
            @PathVariable Long id,
            @RequestParam String approvedBy
    ) {
        adminService.approveHospital(id, approvedBy);
        return ResponseEntity.ok("Hospital approved successfully");
    }

 
    @PostMapping("/hospitals/{id}/reject")
    public ResponseEntity<String> rejectHospital(
            @PathVariable Long id,
            @RequestParam String reason
    ) {
        adminService.rejectHospital(id, reason);
        return ResponseEntity.ok("Hospital rejected successfully");
    }

 
    @PostMapping("/hospitals/batch-approve")
    public ResponseEntity<Map<String, Object>> batchApproveHospitals(
            @RequestBody List<Long> ids,
            @RequestParam String approvedBy
    ) {
        Map<String, Object> result = adminService.batchApproveHospitals(ids, approvedBy);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/rescuers/paginated")
    public ResponseEntity<Page<Rescuer>> getRescuersPaginated(
            @RequestParam(required = false) ApprovalStatus status,
            @PageableDefault(size = 20, sort = "registrationDate") Pageable pageable
    ) {
        return ResponseEntity.ok(adminService.getRescuersByStatusPaginated(status, pageable));
    }

 
    @GetMapping("/rescuers")
    public ResponseEntity<List<Rescuer>> getRescuers(
            @RequestParam(required = false) ApprovalStatus status
    ) {
        return ResponseEntity.ok(adminService.getRescuersByStatus(status));
    }

 
    @PostMapping("/rescuers/{id}/approve")
    public ResponseEntity<String> approveRescuer(
            @PathVariable Long id,
            @RequestParam String approvedBy
    ) {
        adminService.approveRescuer(id, approvedBy);
        return ResponseEntity.ok("Rescuer approved successfully");
    }

 
    @PostMapping("/rescuers/{id}/reject")
    public ResponseEntity<String> rejectRescuer(
            @PathVariable Long id,
            @RequestParam String reason
    ) {
        adminService.rejectRescuer(id, reason);
        return ResponseEntity.ok("Rescuer rejected successfully");
    }

  

    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> getStatistics() {
        return ResponseEntity.ok(adminService.getStatistics());
    }

  
    @PostMapping("/cache/clear")
    public ResponseEntity<String> clearCaches() {
        adminService.clearAdminCaches();
        return ResponseEntity.ok("All admin caches cleared successfully");
    }
}