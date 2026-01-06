package com.ecoththreads.model;

import java.time.LocalDateTime;

public class DonationPickup {

    private String id;
    private String itemId;
    private String ownerId;
    private String ngo;
    private String status;
    private LocalDateTime created;

    public DonationPickup() {
        // default constructor required by Spring
    }

    public DonationPickup(String id,
                          String itemId,
                          String ownerId,
                          String ngo) {

        this.id = id;
        this.itemId = itemId;
        this.ownerId = ownerId;
        this.ngo = ngo;
        this.status = "SCHEDULED";
        this.created = LocalDateTime.now();
    }

    public synchronized void markPicked() {
        this.status = "PICKED";
    }

    public String getId() {
        return id;
    }

    public String getItemId() {
        return itemId;
    }

    public String getOwnerId() {
        return ownerId;
    }

    public String getNgo() {
        return ngo;
    }

    public String getStatus() {
        return status;
    }

    public void setNgo(String ngo) {
        this.ngo = ngo;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
