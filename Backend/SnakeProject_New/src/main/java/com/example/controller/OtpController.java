package com.example.controller;

import com.example.service.OtpService;
import com.example.security.JwtUtil;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
@RequestMapping("/otp")
public class OtpController {

    @Autowired
    private OtpService otpService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private com.example.service.RefreshTokenService refreshTokenService;

    @PostMapping("/send")
    public String sendOtp(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        return otpService.generateAndSendOtp(email);
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String otp = request.get("otp");
        boolean isValid = otpService.verifyOtp(email, otp);
        if (isValid) {
          
            String token = jwtUtil.generateToken(email);
          
            var refreshToken = refreshTokenService.createRefreshToken(email, 30);
            Map<String, Object> resp = new java.util.HashMap<>();
            resp.put("token", token);
            resp.put("refreshToken", refreshToken.getToken());
            resp.put("expiresIn", jwtUtil.getExpiryMillis());
            return ResponseEntity.ok(resp);
        }
        return ResponseEntity.status(401).body(Map.of("error", "Invalid or expired OTP!"));
    }

}
