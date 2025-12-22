package com.digitalbank.account.controller;

import com.digitalbank.account.dto.AccountResponse;
import com.digitalbank.account.dto.CreateAccountRequest;
import com.digitalbank.account.service.AccountService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/accounts")
@RequiredArgsConstructor
@Tag(name = "Accounts", description = "Account management endpoints")
@SecurityRequirement(name = "bearerAuth")
public class AccountController {

    private final AccountService accountService;

    @GetMapping
    @Operation(summary = "Get all accounts for current user")
    public ResponseEntity<List<AccountResponse>> getAccounts(Authentication authentication) {
        UUID userId = UUID.fromString(authentication.getName());
        List<AccountResponse> accounts = accountService.getAccountsByUserId(userId);
        return ResponseEntity.ok(accounts);
    }

    @GetMapping("/{accountId}")
    @Operation(summary = "Get account by ID")
    public ResponseEntity<AccountResponse> getAccount(
            @PathVariable UUID accountId,
            Authentication authentication) {
        UUID userId = UUID.fromString(authentication.getName());
        AccountResponse account = accountService.getAccountById(accountId, userId);
        return ResponseEntity.ok(account);
    }

    @PostMapping
    @Operation(summary = "Create a new account")
    public ResponseEntity<AccountResponse> createAccount(
            @Valid @RequestBody CreateAccountRequest request,
            Authentication authentication) {
        UUID userId = UUID.fromString(authentication.getName());
        AccountResponse account = accountService.createAccount(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(account);
    }
}
