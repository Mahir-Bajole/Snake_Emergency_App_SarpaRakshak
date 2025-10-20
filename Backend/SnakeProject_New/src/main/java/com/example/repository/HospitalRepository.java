package com.example.repository;

import com.example.model.Hospital;
import com.example.model.ApprovalStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HospitalRepository extends JpaRepository<Hospital, Long> {

 
    List<Hospital> findByStatus(ApprovalStatus status);

   
    @Query("SELECT h FROM Hospital h WHERE h.status = 'APPROVED' AND h.hasAntivenom = true")
    List<Hospital> findApprovedHospitalsWithAntivenom();

   
    @Query("SELECT h FROM Hospital h WHERE h.status = 'APPROVED'")
    List<Hospital> findApprovedHospitals();
    List<Hospital> findByHasAntivenomTrue();
    Page<Hospital> findByStatus(ApprovalStatus status, Pageable pageable);




 
    long countByStatus(ApprovalStatus status);

   
    @Query("SELECT h FROM Hospital h WHERE h.status = 'PENDING' ORDER BY h.registrationDate ASC")
    List<Hospital> findPendingHospitalsOrderedByDate();

   
    @Query("SELECT h FROM Hospital h WHERE h.status = 'APPROVED' AND " +
            "(LOWER(h.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
            "LOWER(h.address) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    List<Hospital> searchApprovedHospitals(String searchTerm);
}
