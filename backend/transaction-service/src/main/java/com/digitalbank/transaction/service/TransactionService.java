package com.digitalbank.transaction.service;

import com.digitalbank.transaction.dto.TransactionResponse;
import com.digitalbank.transaction.dto.TransferRequest;
import com.digitalbank.transaction.dto.TransferResponse;
import com.digitalbank.transaction.entity.Transaction;
import com.digitalbank.transaction.exception.TransactionException;
import com.digitalbank.transaction.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;

    @Transactional(readOnly = true)
    public Page<TransactionResponse> getTransactionsByAccountId(UUID accountId, Pageable pageable) {
        return transactionRepository.findByAccountId(accountId, pageable)
                .map(TransactionResponse::from);
    }

    @Transactional(readOnly = true)
    public Page<TransactionResponse> getTransactionsByAccountIds(List<UUID> accountIds, Pageable pageable) {
        return transactionRepository.findByAccountIdIn(accountIds, pageable)
                .map(TransactionResponse::from);
    }

    @Transactional
    public TransferResponse createTransfer(TransferRequest request, UUID userId) {
        if (request.getFromAccountId().equals(request.getToAccountId())) {
            throw new TransactionException("Cannot transfer to the same account");
        }

        if (request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new TransactionException("Transfer amount must be positive");
        }

        UUID correlationId = UUID.randomUUID();
        
        log.info("Transfer request: {} -> {}, amount: {}, correlationId: {}",
                request.getFromAccountId(), request.getToAccountId(), 
                request.getAmount(), correlationId);

        return TransferResponse.success(correlationId, request);
    }

    @Transactional
    public void recordTransaction(UUID accountId, Transaction.Direction direction, 
                                   BigDecimal amount, Transaction.Category category,
                                   String memo, UUID correlationId, BigDecimal balanceAfter) {
        Transaction transaction = Transaction.builder()
                .accountId(accountId)
                .direction(direction)
                .amount(amount)
                .category(category)
                .memo(memo)
                .correlationId(correlationId)
                .balanceAfter(balanceAfter)
                .build();

        transactionRepository.save(transaction);
    }
}
