package com.digitalbank.transaction.repository;

import com.digitalbank.transaction.entity.Transaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, UUID> {
    
    Page<Transaction> findByAccountId(UUID accountId, Pageable pageable);
    
    List<Transaction> findByCorrelationId(UUID correlationId);
    
    Page<Transaction> findByAccountIdIn(List<UUID> accountIds, Pageable pageable);
}
