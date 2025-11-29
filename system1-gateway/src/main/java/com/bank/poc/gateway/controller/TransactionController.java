package com.bank.poc.gateway.controller;

import com.bank.poc.gateway.dto.Response;
import com.bank.poc.gateway.dto.TransactionRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class TransactionController {

    @Autowired
    private RestTemplate restTemplate;

    private static final String SYSTEM2_URL = "http://localhost:8082";

    @PostMapping("/transaction")
    public Response handleTransaction(@RequestBody TransactionRequest req) {
        // Step 1: Validate input
        if (req.getCardNumber() == null || req.getCardNumber().isEmpty()) {
            return Response.builder()
                    .success(false)
                    .message("Card number is required")
                    .build();
        }

        if (req.getPin() == null || req.getPin().isEmpty()) {
            return Response.builder()
                    .success(false)
                    .message("PIN is required")
                    .build();
        }

        if (req.getAmount() <= 0) {
            return Response.builder()
                    .success(false)
                    .message("Amount must be greater than 0")
                    .build();
        }

        if (req.getType() == null || (!req.getType().equals("withdraw") && !req.getType().equals("topup"))) {
            return Response.builder()
                    .success(false)
                    .message("Type must be 'withdraw' or 'topup'")
                    .build();
        }

        // Step 2: Validate card range (only cards starting with 4)
        if (!req.getCardNumber().startsWith("4")) {
            return Response.builder()
                    .success(false)
                    .message("Card range not supported. Only cards starting with '4' are accepted")
                    .build();
        }

        // Step 3: Forward to System 2
        try {
            Response response = restTemplate.postForObject(
                    SYSTEM2_URL + "/api/process",
                    req,
                    Response.class
            );
            return response;
        } catch (Exception e) {
            return Response.builder()
                    .success(false)
                    .message("Error processing transaction: " + e.getMessage())
                    .build();
        }
    }
}
