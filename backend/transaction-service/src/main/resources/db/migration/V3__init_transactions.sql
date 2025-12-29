CREATE TABLE transactions (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    account_id UNIQUEIDENTIFIER NOT NULL,
    direction NVARCHAR(10) NOT NULL,
    amount DECIMAL(19, 4) NOT NULL,
    category NVARCHAR(50) NOT NULL,
    memo NVARCHAR(255),
    correlation_id UNIQUEIDENTIFIER,
    balance_after DECIMAL(19, 4) NOT NULL,
    created_at DATETIME2 NOT NULL DEFAULT GETUTCDATE()
);

CREATE INDEX idx_transactions_account_id ON transactions(account_id);
CREATE INDEX idx_transactions_correlation_id ON transactions(correlation_id);
CREATE INDEX idx_transactions_created_at ON transactions(created_at);
