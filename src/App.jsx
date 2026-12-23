import { useState, useEffect } from 'react'
import './App.css'

const loadData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}
const translations = {
  en: {
    home: 'Home',
    members: 'Members',
    reports: 'Reports',
    settings: 'Settings',
    addExpense: 'Add Expense',
    totalExpenses: 'Total Expenses',
    language: 'Language',
    selectLanguage: 'Select Language',
    save: 'Save',
    cancel: 'Cancel',
    expenses: 'Expenses',
    profile: 'Profile',
    logout: 'Logout'
  },

  hi: {
    home: 'होम',
    members: 'सदस्य',
    reports: 'रिपोर्ट',
    settings: 'सेटिंग्स',
    addExpense: 'खर्च जोड़ें',
    totalExpenses: 'कुल खर्च',
    language: 'भाषा',
    selectLanguage: 'भाषा चुनें',
    save: 'सेव करें',
    cancel: 'रद्द करें',
    expenses: 'खर्चे',
    profile: 'प्रोफाइल',
    logout: 'लॉग आउट'
  },

  hinglish: {
    home: 'Home',
    members: 'Members',
    reports: 'Reports',
    settings: 'Settings',
    addExpense: 'Kharcha Add Karo',
    totalExpenses: 'Total Kharcha',
    language: 'Language',
    selectLanguage: 'Language Chuno',
    save: 'Save Karo',
    cancel: 'Cancel',
    expenses: 'Kharcha',
    profile: 'Profile',
    logout: 'Logout'
  }
}

function App() {
  const t = (key) => {
  return translations[language]?.[key] || translations.en[key] || key
}
  const [members, setMembers] = useState(() =>
    loadData('roommate_members', [
      'Ravi',
      'Member 2',
      'Member 3',
      'Member 4'
    ])
  )

  const [expenses, setExpenses] = useState(() =>
    loadData('roommate_expenses', [])
  )

  const [appName, setAppName] = useState(() =>
    loadData('roommate_app_name', 'RoomMate')
  )

  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [paidBy, setPaidBy] = useState('Ravi')
  const [memberName, setMemberName] = useState('')
  const [showAddMemberPage, setShowAddMemberPage] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)
const [newMemberName, setNewMemberName] = useState('')
const [newMemberPhone, setNewMemberPhone] = useState('')
const [newMemberRole, setNewMemberRole] = useState('')
const [newMemberPhoto, setNewMemberPhoto] = useState('')
const [memberProfiles, setMemberProfiles] = useState(() =>
  loadData('roommate_member_profiles', {})
)

  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  )

  const [filter, setFilter] = useState('All')
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState(() =>
  loadData('roommate_language', 'en')
)

useEffect(() => {
  localStorage.setItem('roommate_language', JSON.stringify(language))
}, [language])
const [activeTab, setActiveTab] = useState('Home')
const [showExpenseModal, setShowExpenseModal] = useState(false)
  useEffect(() => {
    localStorage.setItem('roommate_members', JSON.stringify(members))
  }, [members])

  useEffect(() => {
    localStorage.setItem('roommate_expenses', JSON.stringify(expenses))
  }, [expenses])

  useEffect(() => {
    localStorage.setItem('roommate_app_name', JSON.stringify(appName))
  }, [appName])
  useEffect(() => {
  localStorage.setItem(
    'roommate_member_profiles',
    JSON.stringify(memberProfiles)
  )
}, [memberProfiles])

  useEffect(() => {
    if (!members.includes(paidBy)) {
      setPaidBy(members[0] || '')
    }
  }, [members, paidBy])

  const filteredExpenses = expenses.filter(expense => {
    const month = new Date(expense.date).toISOString().slice(0, 7)
    return month === selectedMonth
  })

  const totalExpense = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount, 0
  )

  const addExpense = () => {
    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter valid expense details.')
      return
    }

    if (!paidBy || !members.includes(paidBy)) {
      alert('Please select a member.')
      return
    }

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      paidBy,
      date: new Date().toISOString()
    }

    setExpenses(prev => [...prev, newExpense])
    setTitle('')
    setAmount('')
    alert('Expense added successfully!')
  }

  const deleteExpense = (id) => {
    if (window.confirm('Delete this expense?')) {
      setExpenses(prev => prev.filter(item => item.id !== id))
    }
  }

  const editExpense = (expense) => {
    const newTitle = window.prompt('Enter new expense name:', expense.title)
    if (newTitle === null || !newTitle.trim()) return

    const newAmount = window.prompt('Enter new amount:', expense.amount)
    if (newAmount === null) return

    if (!Number.isFinite(Number(newAmount)) || Number(newAmount) <= 0) {
      alert('Enter a valid amount.')
      return
    }

    setExpenses(prev =>
      prev.map(item =>
        item.id === expense.id
          ? { ...item, title: newTitle.trim(), amount: Number(newAmount) }
          : item
      )
    )
  }

  const addMember = () => {
    const name = memberName.trim()

    if (!name) {
      alert('Enter member name.')
      return
    }

    if (members.some(member => member.toLowerCase() === name.toLowerCase())) {
      alert('Member already exists.')
      return
    }

    setMembers(prev => [...prev, name])
    setMemberName('')
  }
  const saveNewMember = () => {
  const name = newMemberName.trim()

  if (!name) {
    alert('Please enter member name.')
    return
  }

  if (members.some(member =>
    member.toLowerCase() === name.toLowerCase()
  )) {
    alert('Member already exists.')
    return
  }

  setMembers(prev => [...prev, name])

  setMemberProfiles(prev => ({
    ...prev,
    [name]: {
      phone: newMemberPhone.trim(),
      role: newMemberRole,
      photo: newMemberPhoto
    }
  }))

  setNewMemberName('')
  setNewMemberPhone('')
  setNewMemberRole('')
  setNewMemberPhoto('')
  setShowAddMemberPage(false)

  alert('Member added successfully!')
}

  const deleteMember = (name) => {
    const hasExpenses = expenses.some(item => item.paidBy === name)

    if (hasExpenses) {
      alert('This member has expense records. Cannot delete.')
      return
    }

    if (members.length <= 1) {
      alert('At least one member is required.')
      return
    }

    if (window.confirm(`Delete ${name}?`)) {
      setMembers(prev => prev.filter(member => member !== name))
    }
  }

  const categories = [
    'Food',
    'Rent',
    'Electricity',
    'Travel',
    'Grocery',
    'Other'
  ]

  const categoryColors = [
    '#8b5cf6',
    '#06b6d4',
    '#f59e0b',
    '#22c55e',
    '#ef4444',
    '#ec4899'
  ]

  const categoryTotals = categories.map((cat, index) => ({
    name: cat,
    amount: filteredExpenses
      .filter(item => (item.category || 'Other') === cat)
      .reduce((sum, item) => sum + item.amount, 0),
    color: categoryColors[index]
  }))

  const chartTotal = categoryTotals.reduce(
    (sum, item) => sum + item.amount, 0
  )

  let chartPosition = 0

  const chartGradient = categoryTotals.map(item => {
    const start = chartPosition
    chartPosition += chartTotal
      ? (item.amount / chartTotal) * 100
      : 0

    return `${item.color} ${start}% ${chartPosition}%`
  }).join(', ')

  const memberTotals = members.map(member => ({
    name: member,
    amount: filteredExpenses
      .filter(item => item.paidBy === member)
      .reduce((sum, item) => sum + item.amount, 0)
  }))

  const visibleExpenses = [...filteredExpenses]
    .filter(item => filter === 'All' || item.category === filter)
    .reverse()

  const formatMoney = value =>
    `₹${Number(value).toLocaleString('en-IN')}`
  if (showAddMemberPage) {
  return (
   <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
      <div className="member-form-page">

        <button
          className="back-btn"
          onClick={() => setShowAddMemberPage(false)}
        >
          ← Back
        </button>

        <h1>Add New Member</h1>
        <p>Enter member details below</p>

        <div className="profile-upload">
          {newMemberPhoto ? (
            <img src={newMemberPhoto} alt="Profile" />
          ) : (
            <span>👤</span>
          )}

          <label htmlFor="member-photo">
            Upload Profile Photo
          </label>

          <input
            id="member-photo"
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0]

              if (file) {
                const reader = new FileReader()

                reader.onloadend = () => {
                  setNewMemberPhoto(reader.result)
                }

                reader.readAsDataURL(file)
              }
            }}
          />
        </div>

        <label>Full Name *</label>
        <input
          type="text"
          placeholder="Enter full name"
          value={newMemberName}
          onChange={(e) => setNewMemberName(e.target.value)}
        />

        <label>Mobile Number</label>
        <input
          type="tel"
          placeholder="Enter mobile number"
          value={newMemberPhone}
          onChange={(e) => setNewMemberPhone(e.target.value)}
        />

        <label>Room Role</label>
        <select
          value={newMemberRole}
          onChange={(e) => setNewMemberRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="Roommate">Roommate</option>
          <option value="Room Manager">Room Manager</option>
          <option value="Other">Other</option>
        </select>

        <button
          className="primary-btn"
          onClick={saveNewMember}
        >
          Save Member
        </button>

      </div>
    </div>
  )
}
if (selectedMember) {
  const profile = memberProfiles[selectedMember] || {}

  const totalPaid = expenses
    .filter(expense => expense.paidBy === selectedMember)
    .reduce((total, expense) => total + Number(expense.amount), 0)

  const allExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  )

  const yourShare = members.length
    ? allExpenses / members.length
    : 0

  const balance = totalPaid - yourShare

  return (
    <div className={`app-container ${darkMode ? 'dark' : ''}`}>
      <div className="member-form-page">

        <button
          className="back-btn"
          onClick={() => setSelectedMember(null)}
        >
          ← Back to Members
        </button>

        <div className="profile-upload">
          {profile.photo ? (
            <img src={profile.photo} alt="Member Profile" />
          ) : (
            <span>👤</span>
          )}
        </div>

        <h1 style={{ textAlign: 'center' }}>
          {selectedMember}
        </h1>

        <p style={{ textAlign: 'center' }}>
          RoomMate Member Dashboard
        </p>

        <h3>Expense Dashboard</h3>

        <div className="stats-grid">
          <div className="stat-card purple">
            <span>Total Paid</span>
            <h2>{formatMoney(totalPaid)}</h2>
          </div>

          <div className="stat-card cyan">
            <span>Your Share</span>
            <h2>{formatMoney(yourShare)}</h2>
          </div>

          <div className="stat-card green">
            <span>You Get</span>
            <h2>{formatMoney(Math.max(balance, 0))}</h2>
          </div>

          <div className="stat-card orange">
            <span>You Owe</span>
            <h2>{formatMoney(Math.max(-balance, 0))}</h2>
          </div>
        </div>

        <h3>Personal Information</h3>
        <h3>My Expense History</h3>

<div className="expense-list">
  {expenses.filter(
    expense => expense.paidBy === selectedMember
  ).length === 0 ? (
    <p>No expenses added by this member.</p>
  ) : (
    expenses
      .filter(expense => expense.paidBy === selectedMember)
      .map(expense => (
        <div className="expense-row" key={expense.id}>
          <div className="expense-info">
            <div>
              <strong>{expense.title}</strong>
              <small>
                {expense.category || 'Other'}
              </small>
              <small>
                {new Date(expense.date).toLocaleDateString('en-IN')}
              </small>
            </div>
          </div>

          <strong>{formatMoney(expense.amount)}</strong>
        </div>
      ))
  )}
</div>

        <p>
          <strong>Mobile:</strong> {profile.phone || 'Not added'}
        </p>

        <p>
          <strong>Role:</strong> {profile.role || 'Not added'}
        </p>

      </div>
    </div>
  )
}

  return (
    <div className={`app-container ${darkMode ? 'dark' : ''}`}>

      {/* HEADER */}
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">R</span>
          <div>
            <h1>{appName}</h1>
            <p>Smart Room Expense Manager</p>
          </div>
        </div>

        <span className="room-status">● Room Active</span>
      </header>

      <main className="dashboard">

        {/* WELCOME */}
<section className={`welcome ${activeTab !== 'Home' ? 'tab-hidden' : ''}`}>
          <div>
           <h2>
  {language === 'hi'
    ? 'वापस स्वागत है! 👋'
    : language === 'hinglish'
    ? 'Welcome Back! 👋'
    : 'Welcome Back! 👋'}
</h2>

<p>
  {language === 'hi'
    ? 'अपने कमरे के खर्च आसानी से मैनेज करें।'
    : language === 'hinglish'
    ? 'Apne room ke expenses aasani se manage karo.'
    : 'Manage your room expenses easily.'}
</p>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </section>

        {/* DASHBOARD CARDS */}
        <section className={`stats-grid ${activeTab !== 'Home' ? 'tab-hidden' : ''}`}>
          <div className="stat-card purple">
            <span>Total Expenses</span>
            <h2>{formatMoney(totalExpense)}</h2>
            <p>Selected month</p>
          </div>

          <div className="stat-card cyan">
            <span>Total Members</span>
            <h2>{members.length}</h2>
            <p>Room members</p>
          </div>

          <div className="stat-card orange">
            <span>Average Expense</span>
            <h2>
              {formatMoney(
                members.length ? totalExpense / members.length : 0
              )}
            </h2>
            <p>Per member</p>
          </div>

          <div className="stat-card green">
            <span>Total Transactions</span>
            <h2>{filteredExpenses.length}</h2>
            <p>This month</p>
          </div>
        </section>

        {/* ADD EXPENSE */}
        <section className={`panel ${activeTab !== 'Home' ? 'tab-hidden' : ''} desktop-expense-panel`}>
          <h2>➕ Add New Expense</h2>

          <div className="form-grid">
            <div>
              <label>Expense Name</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Electricity Bill"
              />
            </div>

            <div>
              <label>Amount (₹)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Enter amount"
              />
            </div>

            <div>
              <label>Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label>Paid By</label>
              <select
                value={paidBy}
                onChange={e => setPaidBy(e.target.value)}
              >
                {members.map(member => (
                  <option key={member}>{member}</option>
                ))}
              </select>
            </div>
          </div>

          <button className="primary-btn" onClick={addExpense}>
            + Add Expense
          </button>
        </section>

        {/* MEMBERS */}
        <section className={`panel ${activeTab !== 'Members' ? 'tab-hidden' : ''}`} id="members-section">
          <h2>👥 Room Members</h2>

          <div className="member-form">
            <button
  className="primary-btn"
  onClick={() => setShowAddMemberPage(true)}
>
  + Add New Member
</button>
           
          </div>

            <div className="member-list">
  {members.map(member => (
    <div
      className="member-item"
      key={member}
      onClick={() => setSelectedMember(member)}
      style={{ cursor: 'pointer' }}
    >
      <span>
        {memberProfiles[member]?.photo ? (
          <img
            src={memberProfiles[member].photo}
            alt={member}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
        ) : (
          '👤'
        )}
        {' '}{member}
      </span>

      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation()
          deleteMember(member)
        }}
      >
        Delete
      </button>
    </div>
  ))}
</div>
        </section>

        {/* MONTHLY REPORT */}
        <section className={`panel ${activeTab !== 'Reports' ? 'tab-hidden' : ''}`} id="reports-section">
          <h2>📊 Monthly Report</h2>

          <label>Select Month</label>
          <input
            type="month"
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
          />

          <div className="report-total">
            <span>Total Monthly Spending</span>
            <h2>{formatMoney(totalExpense)}</h2>
          </div>
        </section>

        {/* CATEGORY CHART */}
        <section className={`panel ${activeTab !== 'Reports' ? 'tab-hidden' : ''}`}>
          <h2>📈 Category Report</h2>

          <div className="chart-layout">
            <div
              className="pie-chart"
              style={{
                background: chartTotal
                  ? `conic-gradient(${chartGradient})`
                  : '#d1d5db'
              }}
            >
              <div className="chart-center">
                <span>Total</span>
                <strong>{formatMoney(chartTotal)}</strong>
              </div>
            </div>

            <div className="category-list">
              {categoryTotals.map(item => (
                <div className="category-item" key={item.name}>
                  <span>
                    <i style={{ background: item.color }} />
                    {item.name}
                  </span>
                  <strong>{formatMoney(item.amount)}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MEMBER REPORT */}
        <section className={`panel ${activeTab !== 'Reports' ? 'tab-hidden' : ''}`}>
          <h2>👤 Member Expense Report</h2>

          {memberTotals.map(member => (
            <div className="member-report" key={member.name}>
              <span>{member.name}</span>
              <strong>{formatMoney(member.amount)}</strong>
            </div>
          ))}
        </section>

        {/* EXPENSE HISTORY */}
        <section className={`panel ${activeTab !== 'Reports' ? 'tab-hidden' : ''}`}>
          <h2>📋 Expense History</h2>

          <label>Filter Category</label>
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option>All</option>
            {categories.map(cat => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

          <div className="expense-list">
            {visibleExpenses.length === 0 ? (
              <p className="empty-message">No expenses found.</p>
            ) : (
              visibleExpenses.map(expense => (
                <div className="expense-row" key={expense.id}>
                  <div className="expense-info">
                    <span className="expense-icon">₹</span>

                    <div>
                      <strong>{expense.title}</strong>
                      <small>
                        {expense.category || 'Other'} • Paid by {expense.paidBy}
                      </small>
                      <small>
                        {new Date(expense.date).toLocaleDateString('en-IN')}
                      </small>
                    </div>
                  </div>

                  <div className="expense-actions">
                    <strong>{formatMoney(expense.amount)}</strong>
                    <button onClick={() => editExpense(expense)}>
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => deleteExpense(expense.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* PROFILE & SETTINGS */}
        <section className={`panel ${activeTab !== 'Settings' ? 'tab-hidden' : ''}`} id="settings-section">
          <h2>⚙️ {t('settings')} & {t('profile')}</h2>

          <label>{language === 'hi' ? 'ऐप का नाम' : language === 'hinglish' ? 'App Ka Naam' : 'App Name'}</label>
          <input
            type="text"
            value={appName}
            onChange={e => setAppName(e.target.value)}
            placeholder="Enter App Name"
          />

          <p>
  {language === 'hi'
    ? 'अपने RoomMate ऐप का नाम बदलें।'
    : language === 'hinglish'
    ? 'Apne RoomMate app ka naam badlo.'
    : 'Change your RoomMate app name.'}
</p>
          <div className="language-settings">

  <label>🌐 Language / भाषा</label>

  <select
    value={language}
    onChange={e => setLanguage(e.target.value)}
  >
    <option value="en">English</option>
    <option value="hi">हिंदी (Hindi)</option>
    <option value="hinglish">Hinglish</option>
  </select>

  <p>{t('selectLanguage')}</p>

</div>
        </section>

      </main>
      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="mobile-bottom-nav">

        <button
          className={`nav-item ${activeTab === 'Home' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Home')
            
          }}
        >
          <span className="nav-icon">⌂</span>
          <span>{t('home')}</span>
        </button>

        <button
          className={`nav-item ${activeTab === 'Members' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Members')
            
          }}
        >
          <span className="nav-icon">♙</span>
          <span>{t('members')}</span>
        </button>

        <button
          className="nav-item"
          onClick={() => setShowExpenseModal(true)}
        >
          <span className="add-nav-button">+</span>
          <span>{t('addExpense')}</span>
        </button>

        <button
          className={`nav-item ${activeTab === 'Reports' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Reports')
            
          }}
        >
          <span className="nav-icon">▥</span>
          <span>{t('reports')}</span>
        </button>

        <button
          className={`nav-item ${activeTab === 'Settings' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Settings')
            
          }}
        >
          <span className="nav-icon">⚙</span>
          <span>{t('settings')}</span>
        </button>

      </nav>
      {/* ADD EXPENSE POPUP */}
{showExpenseModal && (
  <div
    className="expense-modal-overlay"
    onClick={() => setShowExpenseModal(false)}
  >
    <div
      className="expense-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="modal-header">
        <h2>Add New Expense</h2>

        <button
          type="button"
          onClick={() => setShowExpenseModal(false)}
        >
          ×
        </button>
      </div>

      <form onSubmit={(e) => {
        e.preventDefault()
        addExpense()
      }}>
        <label>Expense Name</label>
        <input
          type="text"
          placeholder="Enter expense name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Rent</option>
          <option>Electricity</option>
          <option>Travel</option>
          <option>Grocery</option>
          <option>Other</option>
        </select>

        <label>Paid By</label>
        <select
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
        >
          {members.map((member) => (
            <option key={member} value={member}>
              {member}
            </option>
          ))}
        </select>

        <button type="submit" className="save-expense-btn">
          Save Expense
        </button>
      </form>
    </div>
  </div>
)}

      <footer className="footer">
        <p>© 2026 {appName} | Smart Room Expense Manager</p>
      </footer>

    </div>
  )
}

export default App