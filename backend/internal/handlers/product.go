package handlers

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"provena_backend/internal/models"

	"github.com/jung-kurt/gofpdf"
	"github.com/skip2/go-qrcode"
)

type ProductHandler struct {
	DB *sql.DB
}

func (h *ProductHandler) CreateOrGetProduct(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Content-Type", "application/json")

	if r.Method == "POST" {
		var p models.Product
		if err := json.NewDecoder(r.Body).Decode(&p); err != nil {
			http.Error(w, err.Error(), 400)
			return
		}

		_, err := h.DB.Exec("INSERT INTO products (id, name, location, owner) VALUES ($1, $2, $3, $4)", p.ID, p.Name, p.Location, p.Owner)
		if err != nil {
			http.Error(w, err.Error(), 500)
			return
		}

		json.NewEncoder(w).Encode(p)
		return
	}

	if r.Method == "GET" {
		id := r.URL.Query().Get("id")
		var p models.Product
		err := h.DB.QueryRow("SELECT id, name, location, owner FROM products WHERE id = $1", id).Scan(&p.ID, &p.Name, &p.Location, &p.Owner)

		if err == sql.ErrNoRows {
			http.Error(w, "Product not found", 404)
			return
		} else if err != nil {
			http.Error(w, err.Error(), 500)
			return
		}

		json.NewEncoder(w).Encode(p)
	}
}

func (h *ProductHandler) UpdateLocation(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Content-Type", "application/json")

	if r.Method == "OPTIONS" {
		return
	}

	if r.Method != "POST" {
		http.Error(w, "Method not allowed", 405)
		return
	}

	type UpdateReq struct {
		ID          string `json:"id"`
		NewLocation string `json:"new_location"`
	}

	var req UpdateReq
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), 400)
		return
	}

	_, err := h.DB.Exec("UPDATE products SET location = $1 WHERE id = $2", req.NewLocation, req.ID)
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}

	json.NewEncoder(w).Encode(map[string]string{"status": "updated", "location": req.NewLocation})
}

func (h *ProductHandler) GetStats(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Content-Type", "application/json")

	var total int
	var uniqueOwners int

	err := h.DB.QueryRow("SELECT count(*) FROM products").Scan(&total)
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}

	err = h.DB.QueryRow("SELECT count(DISTINCT owner) FROM products").Scan(&uniqueOwners)
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}

	json.NewEncoder(w).Encode(map[string]int{
		"total_products": total,
		"unique_owners":  uniqueOwners,
	})
}

func (h *ProductHandler) GenerateQR(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	if id == "" {
		http.Error(w, "Missing ID", 400)
		return
	}

	png, err := qrcode.Encode(fmt.Sprintf("https://provena.app/track/%s", id), qrcode.Medium, 256)
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}

	w.Header().Set("Content-Type", "image/png")
	w.Write(png)
}

func (h *ProductHandler) GenerateCertificate(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	if id == "" {
		http.Error(w, "Missing ID", 400)
		return
	}

	var p models.Product
	err := h.DB.QueryRow("SELECT id, name, location, owner FROM products WHERE id = $1", id).Scan(&p.ID, &p.Name, &p.Location, &p.Owner)
	if err != nil {
		http.Error(w, "Product not found", 404)
		return
	}

	pdf := gofpdf.New("P", "mm", "A4", "")
	pdf.AddPage()

	pdf.SetFont("Arial", "B", 24)
	pdf.Cell(40, 10, "Certificate of Authenticity")
	pdf.Ln(20)

	pdf.SetFont("Arial", "", 12)
	pdf.Cell(0, 10, fmt.Sprintf("This document certifies the authenticity of the product registered on the Provena Blockchain."))
	pdf.Ln(12)

	pdf.SetFont("Arial", "B", 14)
	pdf.Cell(0, 10, "Product Details:")
	pdf.Ln(10)

	pdf.SetFont("Courier", "", 12)
	pdf.Cell(0, 10, fmt.Sprintf("Product ID:   %s", p.ID))
	pdf.Ln(8)
	pdf.Cell(0, 10, fmt.Sprintf("Item Name:    %s", p.Name))
	pdf.Ln(8)
	pdf.Cell(0, 10, fmt.Sprintf("Current Loc:  %s", p.Location))
	pdf.Ln(8)
	pdf.Cell(0, 10, fmt.Sprintf("Owner:        %s", p.Owner))
	pdf.Ln(20)

	pdf.SetFont("Arial", "I", 10)
	pdf.Cell(0, 10, "Verified by Provena Supply Chain Network")
	pdf.Ln(5)
	pdf.Cell(0, 10, "Date Generated: 2024-05-20")

	w.Header().Set("Content-Type", "application/pdf")
	w.Header().Set("Content-Disposition", fmt.Sprintf("attachment; filename=certificate-%s.pdf", id))
	err = pdf.Output(w)
	if err != nil {
		http.Error(w, err.Error(), 500)
	}
}