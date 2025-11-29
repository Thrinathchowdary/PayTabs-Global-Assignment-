package com.bank.poc.core;

import com.bank.poc.core.entity.Card;
import com.bank.poc.core.repository.CardRepository;
import com.bank.poc.core.service.CardService;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CoreBankApplication {

    public static void main(String[] args) {
        SpringApplication.run(CoreBankApplication.class, args);
    }

    @Bean
    public Object initializeData(CardRepository cardRepository, CardService cardService) {
        // Seed initial card data
        Card card = new Card();
        card.setCardNumber("4123456789012345");
        card.setPinHash(cardService.hashPin("1234"));
        card.setBalance(1000.00);
        card.setCustomerName("John Doe");

        cardRepository.save(card);
        System.out.println("Initial card data seeded: 4123456789012345 with balance 1000.00");

        return null;
    }
}
