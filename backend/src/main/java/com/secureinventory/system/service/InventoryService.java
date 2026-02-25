package com.secureinventory.system.service;

import com.secureinventory.system.entity.Product;
import com.secureinventory.system.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InventoryService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private AuditLogService auditLogService;

    @Transactional
    public Product addProduct(Product product) {
        if (productRepository.findByBarcode(product.getBarcode()).isPresent()) {
            throw new RuntimeException("Barcode already exists");
        }
        Product saved = productRepository.save(product);
        auditLogService.log("PRODUCT_ADD",
                "Added product: " + product.getName() + " with barcode: " + product.getBarcode());
        return saved;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductByBarcode(String barcode) {
        return productRepository.findByBarcode(barcode)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    @Transactional
    public void updateStock(Long productId, int totalQuantityChange) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setTotalQuantity(product.getTotalQuantity() + totalQuantityChange);
        product.setAvailableQuantity(product.getAvailableQuantity() + totalQuantityChange);

        if (product.getAvailableQuantity() < 0) {
            throw new RuntimeException("Insufficient stock");
        }

        productRepository.save(product);
    }
}
