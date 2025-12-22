package com.digitalbank.account.service;

import com.digitalbank.account.dto.AccountResponse;
import com.digitalbank.account.dto.CreateAccountRequest;
import com.digitalbank.account.entity.Account;
import com.digitalbank.account.exception.AccountException;
import com.digitalbank.account.repository.AccountRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AccountServiceTest {

    @Mock
    private AccountRepository accountRepository;

    private AccountService accountService;

    @BeforeEach
    void setUp() {
        accountService = new AccountService(accountRepository);
    }

    @Test
    void shouldGetAccountsByUserId() {
        UUID userId = UUID.randomUUID();
        Account account = Account.builder()
                .id(UUID.randomUUID())
                .userId(userId)
                .accountType(Account.AccountType.CHEQUING)
                .balance(BigDecimal.valueOf(1000))
                .currency("CAD")
                .accountNumber("123456789012")
                .build();

        when(accountRepository.findByUserId(userId)).thenReturn(List.of(account));

        List<AccountResponse> accounts = accountService.getAccountsByUserId(userId);

        assertThat(accounts).hasSize(1);
        assertThat(accounts.get(0).getAccountType()).isEqualTo("CHEQUING");
    }

    @Test
    void shouldCreateAccount() {
        UUID userId = UUID.randomUUID();
        CreateAccountRequest request = CreateAccountRequest.builder()
                .accountType(Account.AccountType.SAVINGS)
                .currency("CAD")
                .build();

        when(accountRepository.existsByAccountNumber(anyString())).thenReturn(false);
        when(accountRepository.save(any(Account.class))).thenAnswer(invocation -> {
            Account account = invocation.getArgument(0);
            account.setId(UUID.randomUUID());
            return account;
        });

        AccountResponse response = accountService.createAccount(request, userId);

        assertThat(response).isNotNull();
        assertThat(response.getAccountType()).isEqualTo("SAVINGS");
        assertThat(response.getBalance()).isEqualTo(BigDecimal.ZERO);
    }

    @Test
    void shouldThrowExceptionWhenAccountNotFound() {
        UUID accountId = UUID.randomUUID();
        UUID userId = UUID.randomUUID();

        when(accountRepository.findByIdAndUserId(accountId, userId)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> accountService.getAccountById(accountId, userId))
                .isInstanceOf(AccountException.class)
                .hasMessage("Account not found");
    }
}
