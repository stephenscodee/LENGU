package repository

import (
	"antigravity/backend/internal/models"
	"errors"
	"sync"
	"time"

	"github.com/google/uuid"
)

type Repository interface {
	// User operations
	CreateUser(username, password string) (*models.User, error)
	GetUser(id string) (*models.User, error)
	GetUserByUsername(username string) (*models.User, error)

	// Note operations
	CreateNote(userID, title, content string) (*models.Note, error)
	GetNote(id string) (*models.Note, error)
	GetNotesByUserID(userID string) ([]*models.Note, error)
	UpdateNote(id, title, content string) (*models.Note, error)
	DeleteNote(id string) error
}

type MemoryRepository struct {
	users      map[string]*models.User
	notes      map[string]*models.Note
	usersMutex sync.RWMutex
	notesMutex sync.RWMutex
}

func NewMemoryRepository() *MemoryRepository {
	return &MemoryRepository{
		users: make(map[string]*models.User),
		notes: make(map[string]*models.Note),
	}
}

func (r *MemoryRepository) CreateUser(username, password string) (*models.User, error) {
	r.usersMutex.Lock()
	defer r.usersMutex.Unlock()

	user := &models.User{
		ID:        uuid.New().String(),
		Username:  username,
		Password:  password,
		CreatedAt: time.Now(),
	}
	r.users[user.ID] = user
	return user, nil
}

func (r *MemoryRepository) GetUser(id string) (*models.User, error) {
	r.usersMutex.RLock()
	defer r.usersMutex.RUnlock()

	user, ok := r.users[id]
	if !ok {
		return nil, errors.New("user not found")
	}
	return user, nil
}

func (r *MemoryRepository) GetUserByUsername(username string) (*models.User, error) {
	r.usersMutex.RLock()
	defer r.usersMutex.RUnlock()

	for _, user := range r.users {
		if user.Username == username {
			return user, nil
		}
	}
	return nil, errors.New("user not found")
}

func (r *MemoryRepository) CreateNote(userID, title, content string) (*models.Note, error) {
	r.notesMutex.Lock()
	defer r.notesMutex.Unlock()

	note := &models.Note{
		ID:        uuid.New().String(),
		UserID:    userID,
		Title:     title,
		Content:   content,
		CreatedAt: time.Now(),
		UpdatedAt: time.Now(),
	}
	r.notes[note.ID] = note
	return note, nil
}

func (r *MemoryRepository) GetNote(id string) (*models.Note, error) {
	r.notesMutex.RLock()
	defer r.notesMutex.RUnlock()

	note, ok := r.notes[id]
	if !ok {
		return nil, errors.New("note not found")
	}
	return note, nil
}

func (r *MemoryRepository) GetNotesByUserID(userID string) ([]*models.Note, error) {
	r.notesMutex.RLock()
	defer r.notesMutex.RUnlock()

	var userNotes []*models.Note
	for _, note := range r.notes {
		if note.UserID == userID {
			userNotes = append(userNotes, note)
		}
	}
	return userNotes, nil
}

func (r *MemoryRepository) UpdateNote(id, title, content string) (*models.Note, error) {
	r.notesMutex.Lock()
	defer r.notesMutex.Unlock()

	note, ok := r.notes[id]
	if !ok {
		return nil, errors.New("note not found")
	}
	note.Title = title
	note.Content = content
	note.UpdatedAt = time.Now()
	return note, nil
}

func (r *MemoryRepository) DeleteNote(id string) error {
	r.notesMutex.Lock()
	defer r.notesMutex.Unlock()

	if _, ok := r.notes[id]; !ok {
		return errors.New("note not found")
	}
	delete(r.notes, id)
	return nil
}
