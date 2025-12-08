package database

import (
	"database/sql"
	"fmt"
	"log"

	_ "github.com/lib/pq"
)

func Connect() *sql.DB {
	host := "aws-1-ap-south-1.pooler.supabase.com"
	port := "6543"
	user := "postgres.mklubeswsocbybklyelp"
	password := ".%a34+mF4Ex%_P*"
	dbname := "postgres"

	connStr := fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=require", host, port, user, password, dbname)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal(err)
	}

	if err = db.Ping(); err != nil {
		log.Fatal(err)
	}

	fmt.Println("Connected to Supabase")
	return db
}