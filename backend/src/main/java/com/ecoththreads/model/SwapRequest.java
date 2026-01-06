package com.ecothtthreads.model;

import java.time.LocalDateTime;

public class SwapRequest {

    private String id;
    private String itemId;
    private String offeredItemId;
    private String requesterId;
    private String status;
    private LocalDateTime created;

    public SwapRequest(){}

    public SwapRequest(String id,String itemId,
                       String offeredId,
                       String requesterId){

        this.id=id;
        this.itemId=itemId;
        this.offeredItemId=offeredId;
        this.requesterId=requesterId;
        this.status="REQUESTED";
        this.created=LocalDateTime.now();
    }

    public synchronized void accept(){
        status="ACCEPTED";
    }

    public synchronized void reject(){
        status="REJECTED";
    }

}
