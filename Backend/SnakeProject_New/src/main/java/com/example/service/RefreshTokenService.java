package com.example.service;

import com.example.model.RefreshToken;
import com.example.repository.RefreshTokenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class RefreshTokenService {

    @Autowired
    private RefreshTokenRepository refreshTokenRepository;

   
    public RefreshToken createRefreshToken(String subject, long daysValid) {
        RefreshToken rt = new RefreshToken();
        rt.setToken(UUID.randomUUID().toString());
        rt.setSubject(subject);
        rt.setExpiry(LocalDateTime.now().plusDays(daysValid));
        rt.setRevoked(false);
        return refreshTokenRepository.save(rt);
    }

    public Optional<RefreshToken> findByToken(String token) {
        return refreshTokenRepository.findByToken(token);
    }

    public void revoke(RefreshToken rt) {
        rt.setRevoked(true);
        refreshTokenRepository.save(rt);
    }
}
