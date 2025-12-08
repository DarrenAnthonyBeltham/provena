package main

import (
	"fmt"
	"net/http"
	"provena_backend/internal/database"
	"provena_backend/internal/handlers"
)

func main() {
	db := database.Connect()
	defer db.Close()

	h := &handlers.ProductHandler{DB: db}

	http.HandleFunc("/api/product", h.CreateOrGetProduct)
	http.HandleFunc("/api/product/update", h.UpdateLocation)
	http.HandleFunc("/api/stats", h.GetStats)
	http.HandleFunc("/api/qr", h.GenerateQR)
	http.HandleFunc("/api/certificate", h.GenerateCertificate)

	fmt.Println("Server running on :8080")
	http.ListenAndServe(":8080", nil)
}