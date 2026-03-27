// src/__tests__/AddSurvey.test.jsx
import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

const mockedNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockedNavigate,
  }
})

import { MemoryRouter } from 'react-router-dom'

import AddSurvey from '../components/AddSurvey' 

import axios from 'axios'
vi.mock('axios')

describe('AddSurvey (JSX)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  const setup = () =>
    render(
      <MemoryRouter>
        <AddSurvey />
      </MemoryRouter>
    )

  it('renders UI elements correctly', () => {
    setup()
    expect(screen.getByText(/Add survey/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Enter survey name/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /View Survey/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Home/i })).toBeInTheDocument()
  })

  it('updates surveyName when typing', async () => {
    setup()
    const input = screen.getByPlaceholderText(/Enter survey name/i)
    await userEvent.type(input, 'survey number 1')
    expect(input).toHaveValue('survey number 1')
  })

  it('navigates to /viewsurvey when "View Survey" is clicked', async () => {
    setup()
    const btn = screen.getByRole('button', { name: /View Survey/i })
    await userEvent.click(btn)
    expect(mockedNavigate).toHaveBeenCalledWith('/viewsurvey')
  })

  it('navigates to / when "Home" is clicked', async () => {
    setup()
    const btn = screen.getByRole('button', { name: /Home/i })
    await userEvent.click(btn)
    expect(mockedNavigate).toHaveBeenCalledWith('/')
  })


})