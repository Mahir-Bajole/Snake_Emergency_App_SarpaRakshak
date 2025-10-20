package com.example.service;

import com.example.model.Rescuer;
import com.example.repository.RescuerRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class RescuerServiceTest {

    private RescuerService rescuerService;

    private RescuerRepository rescuerRepository;

    @BeforeEach
    public void setup() {
        rescuerService = new RescuerService();
        rescuerRepository = Mockito.mock(RescuerRepository.class);
        // inject mock repository using reflection
        try {
            java.lang.reflect.Field repoField = RescuerService.class.getDeclaredField("rescuerRepository");
            repoField.setAccessible(true);
            repoField.set(rescuerService, rescuerRepository);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Test
    public void updateLocationIfMoved_noPreviousLocation_updatesAndReturnsTrue() {
        Rescuer r = new Rescuer();
        r.setId(1L);
        r.setLatitude(null);
        r.setLongitude(null);

        when(rescuerRepository.findById(1L)).thenReturn(Optional.of(r));
        when(rescuerRepository.save(any(Rescuer.class))).thenAnswer(i -> i.getArgument(0));

        Optional<Boolean> result = rescuerService.updateLocationIfMoved(1L, 19.0, 72.0, 200.0);
        assertTrue(result.isPresent());
        assertTrue(result.get());
        verify(rescuerRepository, times(1)).save(any(Rescuer.class));
    }

    @Test
    public void updateLocationIfMoved_moveBelowThreshold_returnsFalse() {
        Rescuer r = new Rescuer();
        r.setId(2L);
        r.setLatitude(19.0000);
        r.setLongitude(72.0000);

        when(rescuerRepository.findById(2L)).thenReturn(Optional.of(r));

        // small movement (~10 meters)
        Optional<Boolean> result = rescuerService.updateLocationIfMoved(2L, 19.00009, 72.00009, 200.0);
        assertTrue(result.isPresent());
        assertFalse(result.get());
        verify(rescuerRepository, never()).save(any(Rescuer.class));
    }

    @Test
    public void updateLocationIfMoved_moveAboveThreshold_updatesAndReturnsTrue() {
        Rescuer r = new Rescuer();
        r.setId(3L);
        r.setLatitude(19.0000);
        r.setLongitude(72.0000);

        when(rescuerRepository.findById(3L)).thenReturn(Optional.of(r));
        when(rescuerRepository.save(any(Rescuer.class))).thenAnswer(i -> i.getArgument(0));

        // larger movement (~500 meters)
        Optional<Boolean> result = rescuerService.updateLocationIfMoved(3L, 19.005, 72.005, 200.0);
        assertTrue(result.isPresent());
        assertTrue(result.get());
        verify(rescuerRepository, times(1)).save(any(Rescuer.class));
    }
}
