package com.digitalbank.account.exception;

public class AccountException extends RuntimeException {
    
    public AccountException(String message) {
        super(message);
    }

    public AccountException(String message, Throwable cause) {
        super(message, cause);
    }
}
