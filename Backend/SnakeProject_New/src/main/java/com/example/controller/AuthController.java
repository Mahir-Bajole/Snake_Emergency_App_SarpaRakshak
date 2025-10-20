package com.example.controller;

import com.example.model.RefreshToken;
import com.example.service.RefreshTokenService;
import com.example.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private RefreshTokenService refreshTokenService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@RequestBody Map<String, String> body) {
        String token = body.get("refreshToken");
        if (token == null)
            return ResponseEntity.badRequest().body(Map.of("error", "refreshToken required"));
        var opt = refreshTokenService.findByToken(token);
        if (opt.isEmpty())
            return ResponseEntity.status(401).body(Map.of("error", "Invalid refresh token"));
        RefreshToken rt = opt.get();
        if (rt.isRevoked() || rt.getExpiry().isBefore(java.time.LocalDateTime.now())) {
            return ResponseEntity.status(401).body(Map.of("error", "Refresh token invalid or expired"));
        }

       
        String newJwt = jwtUtil.generateToken(rt.getSubject());
      
        var newRt = refreshTokenService.createRefreshToken(rt.getSubject(), 30);
        refreshTokenService.revoke(rt);

        return ResponseEntity
                .ok(Map.of("token", newJwt, "refreshToken", newRt.getToken(), "expiresIn", jwtUtil.getExpiryMillis()));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(@RequestBody Map<String, String> body) {
        String token = body.get("refreshToken");
        if (token == null)
            return ResponseEntity.badRequest().body(Map.of("error", "refreshToken required"));
        var opt = refreshTokenService.findByToken(token);
        if (opt.isPresent()) {
            refreshTokenService.revoke(opt.get());
        }
        return ResponseEntity.ok(Map.of("ok", true));
    }
}
