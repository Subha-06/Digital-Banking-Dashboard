package com.digitalbank.transaction.service;

import com.digitalbank.transaction.dto.TransferRequest;
import com.digitalbank.transaction.dto.TransferResponse;
import com.digitalbank.transaction.exception.TransactionException;
import com.digitalbank.transaction.repository.TransactionRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@ExtendWith(MockitoExtension.class)
class TransactionServiceTest {

    @Mock
    private TransactionRepository transactionRepository;

    private TransactionService transactionService;

    @BeforeEach
    void setUp() {
        transactionService = new TransactionService(transactionRepository);
    }

    @Test
    void shouldRejectTransferToSameAccount() {
        UUID accountId = UUID.randomUUID();
        TransferRequest request = TransferRequest.builder()
                .fromAccountId(accountId)
                .toAccountId(accountId)
                .amount(BigDecimal.valueOf(100))
                .build();

        assertThatThrownBy(() -> transactionService.createTransfer(request, UUID.randomUUID()))
                .isInstanceOf(TransactionException.class)
                .hasMessage("Cannot transfer to the same account");
    }

    @Test
    void shouldRejectNegativeAmount() {
        TransferRequest request = TransferRequest.builder()
                .fromAccountId(UUID.randomUUID())
                .toAccountId(UUID.randomUUID())
                .amount(BigDecimal.valueOf(-50))
                .build();

        assertThatThrownBy(() -> transactionService.createTransfer(request, UUID.randomUUID()))
                .isInstanceOf(TransactionException.class)
                .hasMessage("Transfer amount must be positive");
    }

    @Test
    void shouldRejectZeroAmount() {
        TransferRequest request = TransferRequest.builder()
                .fromAccountId(UUID.randomUUID())
                .toAccountId(UUID.randomUUID())
                .amount(BigDecimal.ZERO)
                .build();

        assertThatThrownBy(() -> transactionService.createTransfer(request, UUID.randomUUID()))
                .isInstanceOf(TransactionException.class)
                .hasMessage("Transfer amount must be positive");
    }

    @Test
    void shouldCreateTransferSuccessfully() {
        TransferRequest request = TransferRequest.builder()
                .fromAccountId(UUID.randomUUID())
                .toAccountId(UUID.randomUUID())
                .amount(BigDecimal.valueOf(100))
                .memo("Test transfer")
                .build();

        TransferResponse response = transactionService.createTransfer(request, UUID.randomUUID());

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo("COMPLETED");
        assertThat(response.getCorrelationId()).isNotNull();
        assertThat(response.getAmount()).isEqualTo(BigDecimal.valueOf(100));
    }
}
