package org.dam.velumi.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Visita {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String ip;
    private String pais;
    private String codigoPais;
    private LocalDateTime fecha;

    @PrePersist
    void antesDeGuardar() {
        this.fecha = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getIp() { return ip; }
    public void setIp(String ip) { this.ip = ip; }
    public String getPais() { return pais; }
    public void setPais(String pais) { this.pais = pais; }
    public String getCodigoPais() { return codigoPais; }
    public void setCodigoPais(String codigoPais) { this.codigoPais = codigoPais; }
    public LocalDateTime getFecha() { return fecha; }
}