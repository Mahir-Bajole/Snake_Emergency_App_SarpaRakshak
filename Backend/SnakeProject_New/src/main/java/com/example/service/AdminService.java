package com.example.service;

import com.example.model.ApprovalStatus;
import com.example.model.Hospital;
import com.example.model.Rescuer;
import com.example.repository.HospitalRepository;
import com.example.repository.RescuerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminService {

    @Autowired
    private HospitalRepository hospitalRepository;

    @Autowired
    private RescuerRepository rescuerRepository;

    
    @Cacheable(value = "hospitalsByStatus",
            key = "(#status != null ? #status.toString() : 'all') + '-' + #pageable.pageNumber + '-' + #pageable.pageSize")
    public Page<Hospital> getHospitalsByStatusPaginated(ApprovalStatus status, Pageable pageable) {
        if (status == null) {
            return hospitalRepository.findAll(pageable);
        }
        return hospitalRepository.findByStatus(status, pageable);
    }

   
    public List<Hospital> getHospitalsByStatus(ApprovalStatus status) {
        if (status == null) {
            return hospitalRepository.findAll();
        }
        return hospitalRepository.findByStatus(status);
    }

    @Transactional
    @CacheEvict(value = {"hospitalsByStatus", "hospitalStats"}, allEntries = true)
    public void approveHospital(Long id, String approvedBy) {
        Hospital hospital = hospitalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hospital not found with ID: " + id));

        hospital.setStatus(ApprovalStatus.APPROVED);
        hospital.setApprovedDate(LocalDateTime.now());
        hospital.setApprovedBy(approvedBy);
        hospital.setRejectionReason(null);

        hospitalRepository.save(hospital);
    }

    @Transactional
    @CacheEvict(value = {"hospitalsByStatus", "hospitalStats"}, allEntries = true)
    public void rejectHospital(Long id, String reason) {
        Hospital hospital = hospitalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hospital not found with ID: " + id));

        hospital.setStatus(ApprovalStatus.REJECTED);
        hospital.setRejectionReason(reason);

        hospitalRepository.save(hospital);
    }

 
    @Transactional
    @CacheEvict(value = {"hospitalsByStatus", "hospitalStats"}, allEntries = true)
    public Map<String, Object> batchApproveHospitals(List<Long> ids, String approvedBy) {
        int successCount = 0;
        int failureCount = 0;

        for (Long id : ids) {
            try {
                approveHospital(id, approvedBy);
                successCount++;
            } catch (Exception e) {
                failureCount++;
            }
        }

        Map<String, Object> result = new HashMap<>();
        result.put("successCount", successCount);
        result.put("failureCount", failureCount);
        result.put("totalProcessed", ids.size());
        return result;
    }

  
    @Cacheable(value = "rescuersByStatus",
            key = "(#status != null ? #status.toString() : 'all') + '-' + #pageable.pageNumber + '-' + #pageable.pageSize")
    public Page<Rescuer> getRescuersByStatusPaginated(ApprovalStatus status, Pageable pageable) {
        if (status == null) {
            return rescuerRepository.findAll(pageable);
        }
        return rescuerRepository.findByStatus(status, pageable);
    }

    
    public List<Rescuer> getRescuersByStatus(ApprovalStatus status) {
        if (status == null) {
            return rescuerRepository.findAll();
        }
        return rescuerRepository.findByStatus(status);
    }

    @Transactional
    @CacheEvict(value = {"rescuersByStatus", "rescuerStats"}, allEntries = true)
    public void approveRescuer(Long id, String approvedBy) {
        Rescuer rescuer = rescuerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rescuer not found with ID: " + id));

        rescuer.setStatus(ApprovalStatus.APPROVED);
        rescuer.setApprovedDate(LocalDateTime.now());
        rescuer.setApprovedBy(approvedBy);
        rescuer.setRejectionReason(null);

        rescuerRepository.save(rescuer);
    }

    @Transactional
    @CacheEvict(value = {"rescuersByStatus", "rescuerStats"}, allEntries = true)
    public void rejectRescuer(Long id, String reason) {
        Rescuer rescuer = rescuerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rescuer not found with ID: " + id));

        rescuer.setStatus(ApprovalStatus.REJECTED);
        rescuer.setRejectionReason(reason);

        rescuerRepository.save(rescuer);
    }

    
    @Cacheable(value = "adminStats", key = "'dashboard'")
    public Map<String, Object> getStatistics() {
        Map<String, Object> stats = new HashMap<>();

       
        stats.put("totalHospitals", hospitalRepository.count());
        stats.put("pendingHospitals", hospitalRepository.countByStatus(ApprovalStatus.PENDING));
        stats.put("approvedHospitals", hospitalRepository.countByStatus(ApprovalStatus.APPROVED));
        stats.put("rejectedHospitals", hospitalRepository.countByStatus(ApprovalStatus.REJECTED));

       
        stats.put("totalRescuers", rescuerRepository.count());
        stats.put("pendingRescuers", rescuerRepository.countByStatus(ApprovalStatus.PENDING));
        stats.put("approvedRescuers", rescuerRepository.countByStatus(ApprovalStatus.APPROVED));
        stats.put("rejectedRescuers", rescuerRepository.countByStatus(ApprovalStatus.REJECTED));

        return stats;
    }

    @CacheEvict(value = {"hospitalsByStatus", "rescuersByStatus", "adminStats",
            "hospitalStats", "rescuerStats"}, allEntries = true)
    public void clearAdminCaches() {
       
    }
}