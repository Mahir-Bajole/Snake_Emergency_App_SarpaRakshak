package com.example.service;

import com.example.model.Otp;
import com.example.repository.OtpRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Random;

@Service
public class OtpService {

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private EmailService emailService; 

    
    private String generateOtp() {
        return String.format("%06d", new Random().nextInt(999999));
    }

    public String generateAndSendOtp(String email) {
        if (email == null) return "Invalid email";
      
        String normalizedEmail = email.trim().toLowerCase();

        String otp = generateOtp();
        LocalDateTime expiryTime = LocalDateTime.now().plusMinutes(5);

     
        Optional<Otp> existingOtp = otpRepository.findByEmail(normalizedEmail);
        if (existingOtp.isPresent()) {
            Otp otpEntity = existingOtp.get();
            otpEntity.setOtp(otp);
            otpEntity.setExpiryTime(expiryTime);
            otpRepository.save(otpEntity);
        } else {
            Otp otpEntity = new Otp();
            otpEntity.setEmail(normalizedEmail);
            otpEntity.setOtp(otp);
            otpEntity.setExpiryTime(expiryTime);
            otpRepository.save(otpEntity);
        }

      
    emailService.sendEmail(
        normalizedEmail,
                "Your OTP Code",
                "Your OTP is: " + otp + "\nIt will expire in 5 minutes."
        );

        return "OTP sent to " + email;
    }

    public boolean verifyOtp(String email, String otp) {
        if (email == null || otp == null) return false;

        String normalizedEmail = email.trim().toLowerCase();
        String normalizedOtp = otp.trim();

        Optional<Otp> otpOptional = otpRepository.findByEmail(normalizedEmail);

        if (otpOptional.isPresent()) {
            Otp otpEntity = otpOptional.get();
          
            try {
                System.out.println("[DEBUG][OtpService] verifyOtp called for email=" + normalizedEmail);
                System.out.println("[DEBUG][OtpService] storedOtp='" + otpEntity.getOtp() + "' expiry=" + otpEntity.getExpiryTime());
                System.out.println("[DEBUG][OtpService] incomingOtp='" + normalizedOtp + "'");
            } catch (Exception e) {

            }

            if (otpEntity.getOtp().equals(normalizedOtp) && otpEntity.getExpiryTime().isAfter(LocalDateTime.now())) {
                return true;
            }
        }
        return false;
    }
}
