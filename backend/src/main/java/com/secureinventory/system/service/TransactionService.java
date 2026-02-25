package com.secureinventory.system.service;

import com.secureinventory.system.entity.Officer;
import com.secureinventory.system.entity.Product;
import com.secureinventory.system.entity.Transaction;
import com.secureinventory.system.repository.OfficerRepository;
import com.secureinventory.system.repository.ProductRepository;
import com.secureinventory.system.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OfficerRepository officerRepository;

    @Autowired
    private AuditLogService auditLogService;

    @Transactional
    public Transaction issueProduct(String barcode, String badgeNumber, int quantity) {
        Product product = productRepository.findByBarcode(barcode)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Officer officer = officerRepository.findByBadgeNumber(badgeNumber)
                .orElseThrow(() -> new RuntimeException("Officer not found"));

        if (product.getAvailableQuantity() < quantity) {
            throw new RuntimeException("Insufficient stock");
        }

        product.setAvailableQuantity(product.getAvailableQuantity() - quantity);
        productRepository.save(product);

        Transaction transaction = new Transaction();
        transaction.setProduct(product);
        transaction.setOfficer(officer);
        transaction.setQuantity(quantity);
        transaction.setStatus(Transaction.Status.ISSUED);

        Transaction saved = transactionRepository.save(transaction);
        auditLogService.log("STOCK_ISSUE",
                "Issued " + quantity + " of " + product.getName() + " to " + officer.getName());
        return saved;
    }

    @Transactional
    public void returnProduct(Long transactionId) {
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));

        if (transaction.getStatus() == Transaction.Status.RETURNED) {
            throw new RuntimeException("Already returned");
        }

        Product product = transaction.getProduct();
        product.setAvailableQuantity(product.getAvailableQuantity() + transaction.getQuantity());
        productRepository.save(product);

        transaction.setStatus(Transaction.Status.RETURNED);
        transaction.setReturnedAt(LocalDateTime.now());
        transactionRepository.save(transaction);

        auditLogService.log("STOCK_RETURN", "Returned " + transaction.getQuantity() + " of " + product.getName()
                + " from " + transaction.getOfficer().getName());
    }

    public List<Transaction> getPendingReturns() {
        return transactionRepository.findByStatus(Transaction.Status.ISSUED);
    }
}
