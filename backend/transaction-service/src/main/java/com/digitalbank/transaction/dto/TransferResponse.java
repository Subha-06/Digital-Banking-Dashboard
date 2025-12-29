package com.digitalbank.transaction.dto;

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
public class TransferResponse {

    private UUID correlationId;
    private UUID fromAccountId;
    private UUID toAccountId;
    private BigDecimal amount;
    private String memo;
    private String status;
    private Instant createdAt;

    public static TransferResponse success(UUID correlationId, TransferRequest request) {
        return TransferResponse.builder()
                .correlationId(correlationId)
                .fromAccountId(request.getFromAccountId())
                .toAccountId(request.getToAccountId())
                .amount(request.getAmount())
                .memo(request.getMemo())
                .status("COMPLETED")
                .createdAt(Instant.now())
                .build();
    }
}
