package com.ecothtthreads.exception;

public class EcoException extends RuntimeException {

    public EcoException(String msg) {
        super(msg);
    }

    public EcoException(String msg, Throwable t) {
        super(msg, t);
    }
}
