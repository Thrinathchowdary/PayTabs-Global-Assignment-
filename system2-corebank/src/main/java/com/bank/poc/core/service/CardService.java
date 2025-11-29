package com.bank.poc.core.service;

import com.bank.poc.core.entity.Card;
import com.bank.poc.core.entity.Transaction;
import com.bank.poc.core.repository.CardRepository;
import com.bank.poc.core.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class CardService {

    @Autowired
    private CardRepository cardRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    public String hashPin(String pin) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encodedhash = digest.digest(pin.getBytes());
            StringBuilder hexString = new StringBuilder();
            for (byte b : encodedhash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 algorithm not available", e);
        }
    }

    public boolean validatePin(String cardNumber, String pin) {
        Optional<Card> card = cardRepository.findById(cardNumber);
        if (card.isEmpty()) {
            return false;
        }
        String hashedPin = hashPin(pin);
        return card.get().getPinHash().equals(hashedPin);
    }

    public boolean cardExists(String cardNumber) {
        return cardRepository.existsById(cardNumber);
    }

    public Optional<Card> getCard(String cardNumber) {
        return cardRepository.findById(cardNumber);
    }

    public void processTransaction(String cardNumber, double amount, String type, String status, String reason) {
        Transaction transaction = new Transaction();
        transaction.setCardNumber(cardNumber);
        transaction.setAmount(amount);
        transaction.setType(type);
        transaction.setTimestamp(LocalDateTime.now());
        transaction.setStatus(status);
        transaction.setReason(reason);
        transactionRepository.save(transaction);
    }

    public void updateBalance(String cardNumber, double newBalance) {
        Optional<Card> card = cardRepository.findById(cardNumber);
        if (card.isPresent()) {
            card.get().setBalance(newBalance);
            cardRepository.save(card.get());
        }
    }
}
