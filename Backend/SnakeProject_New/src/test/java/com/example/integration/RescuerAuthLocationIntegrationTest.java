package com.example.integration;

import com.example.model.Rescuer;
import com.example.model.Otp;
import com.example.repository.OtpRepository;
import com.example.repository.RescuerRepository;
import com.example.service.OtpService;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.*;

import java.util.Map;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public class RescuerAuthLocationIntegrationTest {

    @LocalServerPort
    private int port;

    @Autowired
    private TestRestTemplate restTemplate;

    @Autowired
    private RescuerRepository rescuerRepository;

    @Autowired
    private OtpService otpService;

    @Autowired
    private OtpRepository otpRepository;

    @Test
    public void testOtpVerifyAndProtectedLocationUpdate() throws Exception {
        String email = "testuser@example.com";

        // create rescuer with contact equal to email (assumption)
        Rescuer r = new Rescuer();
        r.setName("Test User");
        r.setContact(email);
        r.setAddress("Test Address");
        r.setLatitude(0.0);
        r.setLongitude(0.0);
        r = rescuerRepository.save(r);

        // generate OTP
        otpService.generateAndSendOtp(email);

        // read OTP from repo (synchronous)
        Otp otp = otpRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("otp not found"));

        // verify OTP
        String url = "http://localhost:" + port + "/otp/verify";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, String>> verifyReq = new HttpEntity<>(Map.of("email", email, "otp", otp.getOtp()),
                headers);

        ResponseEntity<Map> verifyResp = restTemplate.postForEntity(url, verifyReq, Map.class);
        Assertions.assertEquals(200, verifyResp.getStatusCodeValue());
        Map body = verifyResp.getBody();
        Assertions.assertNotNull(body.get("token"));
        String token = (String) body.get("token");

        // call location update
        String locUrl = "http://localhost:" + port + "/api/rescuer/" + r.getId() + "/location/check";
        headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(token);
        HttpEntity<Map<String, Object>> locReq = new HttpEntity<>(
                Map.of("latitude", 12.9716, "longitude", 77.5946, "thresholdMeters", 0), headers);

        ResponseEntity<Map> locResp = restTemplate.exchange(locUrl, HttpMethod.PUT, locReq, Map.class);
        Assertions.assertEquals(200, locResp.getStatusCodeValue());
        Map respBody = locResp.getBody();
        Assertions.assertTrue(Boolean.TRUE.equals(respBody.get("updated")));

        // verify DB updated
        Rescuer updated = rescuerRepository.findById(r.getId()).orElseThrow();
        Assertions.assertEquals(12.9716, updated.getLatitude());
        Assertions.assertEquals(77.5946, updated.getLongitude());
    }
}
