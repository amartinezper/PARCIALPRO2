package com.lavadero.carwash.controller;

import com.lavadero.carwash.dto.reservation.ReservationRequest;
import com.lavadero.carwash.dto.reservation.ReservationResponse;
import com.lavadero.carwash.security.JwtUserPrincipal;
import com.lavadero.carwash.service.ReservationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    @GetMapping
    public List<ReservationResponse> getAll(@AuthenticationPrincipal JwtUserPrincipal principal) {
        return reservationService.getAll(principal);
    }

    @GetMapping("/{id}")
    public ReservationResponse getById(@PathVariable Long id, @AuthenticationPrincipal JwtUserPrincipal principal) {
        return reservationService.getById(id, principal);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReservationResponse create(@Valid @RequestBody ReservationRequest request,
                                      @AuthenticationPrincipal JwtUserPrincipal principal) {
        return reservationService.create(request, principal);
    }

    @PutMapping("/{id}")
    public ReservationResponse update(@PathVariable Long id,
                                      @Valid @RequestBody ReservationRequest request,
                                      @AuthenticationPrincipal JwtUserPrincipal principal) {
        return reservationService.update(id, request, principal);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id, @AuthenticationPrincipal JwtUserPrincipal principal) {
        reservationService.delete(id, principal);
    }
}
