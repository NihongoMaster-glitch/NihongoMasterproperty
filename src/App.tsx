import { Link, matchPath, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { StaffLayout, StudentLayout } from './components/Layout.tsx'
import { Account } from './pages/Account.tsx'
import { Examination } from './pages/Examination.tsx'
import { ProfilePage } from './pages/Profile.tsx'
import { MustChange, Register, SignIn, Waiting } from './pages/Auth.tsx'
import { Landing } from './pages/Landing.tsx'
import { BookPage } from './pages/Book.tsx'
import { StaffPrices } from './pages/staff/Prices.tsx'
import { Dashboard } from './pages/Dashboard.tsx'
import { LanguageIndex, ModulePage, SkillPage, SkillsIndex } from './pages/Learn.tsx'
import { Lesson } from './pages/Lesson.tsx'
import { Mock } from './pages/Mock.tsx'
import { JlptTest } from './pages/JlptTest.tsx'
import { StaffAssignments, StaffClasses, StaffLessons, StaffWriting, Student, Students } from './pages/staff/Staff.tsx'
import { ActivityPage, Assignments, DailyReview, Schedule, WeakArea, WeakPractice } from './pages/Study.tsx'
import { AgreeAgain, Privacy } from './pages/Privacy.tsx'
import { CertificatePage } from './pages/Certificate.tsx'
import { MyReport, StudentReport } from './pages/Report.tsx'
import { useSession } from './session.tsx'

const NotFound = () => <div className="nx-stack"><h1>Page not found</h1><p><Link to="/">Go to the first page</Link></p></div>

export default function App() {
  const { user, loading, notice } = useSession()
  const { pathname } = useLocation()
  if (loading) return null
  if (pathname === '/privacy') return <Privacy />
  const book = matchPath('/books/:id', pathname)
  if (book) return <BookPage key={book.params.id} id={book.params.id!} />
  if (!user) return (
    <Routes>
      {/* After being signed out, students see why on the sign-in page. */}
      <Route path="/" element={notice ? <SignIn /> : <Landing />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<SignIn />} />
    </Routes>
  )
  if (pathname === '/sign-in' || pathname === '/register') return <Navigate to="/" replace />
  if (user.mustChange) return <MustChange />
  if (user.mustAgree) return <AgreeAgain />
  if (user.status !== 'active') return <Waiting />
  if (user.role === 'staff') return (
    <Routes>
      <Route path="certificates/:id" element={<CertificatePage />} />
      <Route element={<StaffLayout />}>
        <Route index element={<Students />} />
        <Route path="staff/students/:id" element={<Student />} />
        <Route path="staff/students/:id/report" element={<StudentReport />} />
        <Route path="staff/assignments" element={<StaffAssignments />} />
        <Route path="staff/classes" element={<StaffClasses />} />
        <Route path="staff/writing" element={<StaffWriting />} />
        <Route path="staff/prices" element={<StaffPrices />} />
        <Route path="staff/lessons" element={<StaffLessons />} />
        <Route path="lessons/:id" element={<Lesson />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
  return (
    <Routes>
      <Route path="certificates/:id" element={<CertificatePage />} />
      <Route element={<StudentLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="examination" element={<Examination />} />
        <Route path="review" element={<DailyReview />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="activity" element={<ActivityPage />} />
        <Route path="activity/report" element={<MyReport />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="weak" element={<WeakArea />} />
        <Route path="weak/:topic" element={<WeakPractice />} />
        <Route path="language" element={<LanguageIndex />} />
        <Route path="language/:skill" element={<SkillPage />} />
        <Route path="skills" element={<SkillsIndex />} />
        <Route path="skills/:id" element={<ModulePage />} />
        <Route path="lessons/:id" element={<Lesson />} />
        <Route path="mocks/:id" element={<Mock />} />
        <Route path="jlpt-tests/:id" element={<JlptTest />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
