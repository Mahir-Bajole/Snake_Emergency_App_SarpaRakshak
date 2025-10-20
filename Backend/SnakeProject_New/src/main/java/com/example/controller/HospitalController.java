package com.example.controller;

import com.example.dto.HospitalDistanceDto;
import com.example.model.Hospital;
import com.example.service.HospitalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/hospitals")

public class HospitalController {

    @Autowired
    private HospitalService hospitalService;

   
    @GetMapping
    public List<Hospital> getAllHospitals() {
        return hospitalService.getAllHospitals();
    }

  
    @PostMapping
    public Hospital addHospital(@RequestBody Hospital hospital) {
        return hospitalService.saveHospital(hospital);
    }


    @GetMapping("/{id}")
    public Optional<Hospital> getHospitalById(@PathVariable Long id) {
        return hospitalService.getHospitalById(id);
    }

   
    @PutMapping("/{id}")
    public Hospital updateHospital(@PathVariable Long id, @RequestBody Hospital hospitalDetails) {
        return hospitalService.updateHospital(id, hospitalDetails)
                .orElseThrow(() -> new RuntimeException("Hospital not found with id " + id));
    }



    @DeleteMapping("/{id}")
    public boolean deleteHospital(@PathVariable Long id) {
        return hospitalService.deleteHospital(id);
    }

  
    @GetMapping("/withAntivenom")
    public List<Hospital> getHospitalsWithAntivenom() {
        return hospitalService.getHospitalsWithAntivenom();
    }

   
    @GetMapping("/nearby/db")
    public List<HospitalDistanceDto> getNearbyHospitalsFromDb(
            @RequestParam double lat,
            @RequestParam double lon,
            @RequestParam(defaultValue = "10") double radius,
            @RequestParam(defaultValue = "false") Boolean hasAntivenom) {

        return hospitalService.findNearbyHospitalsFromDb(lat, lon, radius, hasAntivenom);
    }



}

