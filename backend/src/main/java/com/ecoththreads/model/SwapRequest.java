package com.ecoththreads.model;

import java.time.LocalDateTime;

public class SwapRequest {

    private String id;
    private String itemId;
    private String offeredItemId;
    private String requesterId;
    private String status;
    private LocalDateTime created;

    public SwapRequest() {}

    public SwapRequest(String id, String itemId,
                       String offeredId,
                       String requesterId) {
        this.id = id;
        this.itemId = itemId;
        this.offeredItemId = offeredId;
        this.requesterId = requesterId;
        this.status = "REQUESTED";
        this.created = LocalDateTime.now();
    }

    public synchronized void accept() { status = "ACCEPTED"; }
    public synchronized void reject() { status = "REJECTED"; }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getItemId() { return itemId; }
    public void setItemId(String itemId) { this.itemId = itemId; }

    public String getOfferedItemId() { return offeredItemId; }
    public void setOfferedItemId(String offeredItemId) { this.offeredItemId = offeredItemId; }

    public String getRequesterId() { return requesterId; }
    public void setRequesterId(String requesterId) { this.requesterId = requesterId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreated() { return created; }
}
