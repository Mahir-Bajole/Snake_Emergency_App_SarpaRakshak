package com.example.repository;

import com.example.dto.RescuerDistanceDto;
import com.example.model.Rescuer;
import com.example.model.ApprovalStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RescuerRepository extends JpaRepository<Rescuer, Long> {

    List<Rescuer> findByStatus(ApprovalStatus status);

    @Query("SELECT r FROM Rescuer r WHERE r.status = 'APPROVED' AND r.available = true")
    List<Rescuer> findApprovedAndAvailableRescuers();

    @Query("SELECT r FROM Rescuer r WHERE r.status = 'APPROVED'")
    List<Rescuer> findApprovedRescuers();

    List<Rescuer> findByAvailableTrue();

    @Query("SELECT r FROM Rescuer r WHERE r.status = 'PENDING' ORDER BY r.registrationDate ASC")
    List<Rescuer> findPendingRescuersOrderedByDate();

    @Query("SELECT r FROM Rescuer r WHERE r.status = 'APPROVED' AND " +
            "(LOWER(r.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
            "LOWER(r.address) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    List<Rescuer> searchApprovedRescuers(String searchTerm);

    @Query("SELECT COUNT(r) FROM Rescuer r WHERE r.status = 'APPROVED' AND r.available = true")
    long countAvailableApprovedRescuers();


    long countByStatus(ApprovalStatus status);

    Page<Rescuer> findByStatus(ApprovalStatus status, Pageable pageable);

    @Query("SELECT new com.example.dto.RescuerDistanceDto(r, " +
            "6371 * acos( cos(radians(:lat)) * cos(radians(r.latitude)) * " +
            "cos(radians(r.longitude) - radians(:lon)) + sin(radians(:lat)) * sin(radians(r.latitude)) ) ) " +
            "FROM Rescuer r " +
            "WHERE r.status = 'APPROVED'")
    List<RescuerDistanceDto> findAllRescuersWithDistance(@Param("lat") double lat, @Param("lon") double lon);


}
