package main

import (
	"fmt"
	"net/http"
	"encoding/json"
	"bytes"

	"fyne.io/fyne/v2"
	"fyne.io/fyne/v2/app"
	"fyne.io/fyne/v2/container"
	"fyne.io/fyne/v2/widget"
)

type Note struct {
	ID      string `json:"id"`
	Title   string `json:"title"`
	Content string `json:"content"`
}

func main() {
	myApp := app.New()
	myWindow := myApp.NewWindow("LENGU Native")
	myWindow.Resize(fyne.NewSize(400, 600))

	status := widget.NewLabel("Welcome to LENGU")
	list := container.NewVBox()

	fetchNotes := func() {
		resp, err := http.Get("http://localhost:8080/api/notes")
		if err != nil {
			status.SetText("Error connecting to backend")
			return
		}
		defer resp.Body.Close()

		var notes []Note
		json.NewDecoder(resp.Body).Decode(&notes)

		list.Objects = nil
		for _, note := range notes {
			list.Add(widget.NewLabel(fmt.Sprintf("%s: %s", note.Title, note.Content)))
		}
		list.Refresh()
	}

	titleEntry := widget.NewEntry()
	titleEntry.SetPlaceHolder("Title...")
	contentEntry := widget.NewMultiLineEntry()
	contentEntry.SetPlaceHolder("Content...")

	addBtn := widget.NewButton("Add Note", func() {
		note := Note{Title: titleEntry.Text, Content: contentEntry.Text}
		jsonData, _ := json.Marshal(note)
		http.Post("http://localhost:8080/api/notes", "application/json", bytes.NewBuffer(jsonData))
		titleEntry.SetText("")
		contentEntry.SetText("")
		fetchNotes()
	})

	myWindow.SetContent(container.NewVScroll(container.NewVBox(
		status,
		titleEntry,
		contentEntry,
		addBtn,
		widget.NewSeparator(),
		list,
	)))

	go fetchNotes()
	myWindow.ShowAndRun()
}
