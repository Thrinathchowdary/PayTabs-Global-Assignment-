package com.bank.poc.core.controller;

import com.bank.poc.core.dto.Response;
import com.bank.poc.core.dto.TransactionRequest;
import com.bank.poc.core.dto.CardDTO;
import com.bank.poc.core.entity.Card;
import com.bank.poc.core.repository.TransactionRepository;
import com.bank.poc.core.service.CardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ProcessingController {

    @Autowired
    private CardService cardService;

    @Autowired
    private TransactionRepository transactionRepository;

    @PostMapping("/process")
    public Response processTransaction(@RequestBody TransactionRequest req) {
        // Step 1: Check if card exists
        if (!cardService.cardExists(req.getCardNumber())) {
            cardService.processTransaction(req.getCardNumber(), req.getAmount(), req.getType(), "FAILED", "Card not found");
            return Response.builder()
                    .success(false)
                    .message("Card not found")
                    .build();
        }

        // Step 2: Validate PIN
        if (!cardService.validatePin(req.getCardNumber(), req.getPin())) {
            cardService.processTransaction(req.getCardNumber(), req.getAmount(), req.getType(), "FAILED", "Invalid PIN");
            return Response.builder()
                    .success(false)
                    .message("Invalid PIN")
                    .build();
        }

        // Step 3: Get card and check balance
        Optional<Card> cardOptional = cardService.getCard(req.getCardNumber());
        if (cardOptional.isEmpty()) {
            cardService.processTransaction(req.getCardNumber(), req.getAmount(), req.getType(), "FAILED", "Card not found");
            return Response.builder()
                    .success(false)
                    .message("Card not found")
                    .build();
        }

        Card card = cardOptional.get();

        // Step 4: Process withdrawal
        if ("withdraw".equals(req.getType())) {
            if (card.getBalance() < req.getAmount()) {
                cardService.processTransaction(req.getCardNumber(), req.getAmount(), "withdraw", "FAILED", "Insufficient balance");
                return Response.builder()
                        .success(false)
                        .message("Insufficient balance")
                        .build();
            }
            double newBalance = card.getBalance() - req.getAmount();
            cardService.updateBalance(req.getCardNumber(), newBalance);
            cardService.processTransaction(req.getCardNumber(), req.getAmount(), "withdraw", "SUCCESS", "Withdrawal completed");

            CardDTO cardDTO = new CardDTO();
            cardDTO.setCardNumber(card.getCardNumber());
            cardDTO.setBalance(newBalance);
            cardDTO.setCustomerName(card.getCustomerName());

            return Response.builder()
                    .success(true)
                    .message("Withdrawal successful")
                    .data(cardDTO)
                    .build();
        }

        // Step 5: Process topup
        if ("topup".equals(req.getType())) {
            double newBalance = card.getBalance() + req.getAmount();
            cardService.updateBalance(req.getCardNumber(), newBalance);
            cardService.processTransaction(req.getCardNumber(), req.getAmount(), "topup", "SUCCESS", "Top-up completed");

            CardDTO cardDTO = new CardDTO();
            cardDTO.setCardNumber(card.getCardNumber());
            cardDTO.setBalance(newBalance);
            cardDTO.setCustomerName(card.getCustomerName());

            return Response.builder()
                    .success(true)
                    .message("Top-up successful")
                    .data(cardDTO)
                    .build();
        }

        cardService.processTransaction(req.getCardNumber(), req.getAmount(), req.getType(), "FAILED", "Invalid transaction type");
        return Response.builder()
                .success(false)
                .message("Invalid transaction type")
                .build();
    }

    @GetMapping("/card/{cardNumber}")
    public Response getCard(@PathVariable String cardNumber) {
        Optional<Card> card = cardService.getCard(cardNumber);
        if (card.isEmpty()) {
            return Response.builder()
                    .success(false)
                    .message("Card not found")
                    .build();
        }

        CardDTO cardDTO = new CardDTO();
        cardDTO.setCardNumber(card.get().getCardNumber());
        cardDTO.setBalance(card.get().getBalance());
        cardDTO.setCustomerName(card.get().getCustomerName());

        return Response.builder()
                .success(true)
                .message("Card found")
                .data(cardDTO)
                .build();
    }

    @GetMapping("/transactions/{cardNumber}")
    public Response getCardTransactions(@PathVariable String cardNumber) {
        List<com.bank.poc.core.entity.Transaction> transactions = transactionRepository.findByCardNumber(cardNumber);
        return Response.builder()
                .success(true)
                .message("Transactions retrieved")
                .data(transactions)
                .build();
    }

    @GetMapping("/transactions")
    public Response getAllTransactions() {
        List<com.bank.poc.core.entity.Transaction> transactions = transactionRepository.findAll();
        return Response.builder()
                .success(true)
                .message("All transactions retrieved")
                .data(transactions)
                .build();
    }
}
