package com.digitalbank.transaction.dto;

import com.digitalbank.transaction.entity.Transaction;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TransactionResponse {

    private UUID id;
    private UUID accountId;
    private String direction;
    private BigDecimal amount;
    private String category;
    private String memo;
    private UUID correlationId;
    private BigDecimal balanceAfter;
    private Instant createdAt;

    public static TransactionResponse from(Transaction transaction) {
        return TransactionResponse.builder()
                .id(transaction.getId())
                .accountId(transaction.getAccountId())
                .direction(transaction.getDirection().name())
                .amount(transaction.getAmount())
                .category(transaction.getCategory().name())
                .memo(transaction.getMemo())
                .correlationId(transaction.getCorrelationId())
                .balanceAfter(transaction.getBalanceAfter())
                .createdAt(transaction.getCreatedAt())
                .build();
    }
}
