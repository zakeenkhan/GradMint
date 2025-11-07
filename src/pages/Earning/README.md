# Task Marketplace - Graduation Mint

## Overview
The Task Marketplace is a comprehensive learning-to-earning platform where verified learners and experienced professionals can earn through real-world projects aligned with their skill set.

## Features

### 1. **Hero/Header Section (Sticky)**
- Graduation Mint logo with "Task Marketplace" branding
- Skill selector dropdown for browsing available skills
- Real-time wallet balance display
- Notification bell with alerts
- User profile avatar
- Progress tracking: "Task X of 20 completed"
- Quick action buttons: Pause Task | Request Help

### 2. **Explore Marketplace Section**
- Grid view of all available skills:
  - Web Development 💻
  - UI/UX Design 🎨
  - Data Science 📊
  - AI & Machine Learning 🤖
  - Cybersecurity 🛡️
  - Mobile Development 📱
  - Backend Development ⚙️
  - Cloud & DevOps ☁️
- Each card shows:
  - Skill icon and description
  - Total tasks available
  - Average payout
  - "Start Tasks" CTA button
- Hover animations with mint glow border

### 3. **Selected Skill Detail View**
- Skill badge and level indicator (Beginner/Intermediate/Advanced)
- Evaluation status display:
  - ✅ "Evaluation Test Passed"
  - ⚠️ "Evaluation Required"
- Evaluation modal with test rules and guidelines

### 4. **Active Task Section**
- Large, elegant task cards featuring:
  - Task title and description
  - Payout amount (PKR)
  - Estimated time to complete
  - Deliverables checklist
  - Acceptance criteria
  - Attached files/resources
  - Suggested learning topics (accordion)
  - "Start Task" CTA button
- Special badge for Final Projects (Tasks 16-20)

### 5. **Locked Task Timeline**
- Horizontal timeline with 20 nodes
- Visual indicators:
  - ✅ Completed tasks: Glowing mint green
  - 🎯 Current task: Highlighted mint circle with pulse animation
  - 🔒 Locked tasks: Faded gray
- Hover tooltips showing task details and payout
- Star icons for final project tasks
- Smooth unlock animation with glow effect

### 6. **Right-Side Task Activity Feed**
- Real-time message thread showing:
  - Reviewer comments and feedback
  - System notifications
  - User messages
- Action buttons:
  - "Request Revision"
  - "Appeal Decision"
- Collapsible chat panel with mint-highlighted bubbles
- Fade-in animation for new messages

### 7. **Task Working Mode**
- Distraction-free workspace with:
  - Gray background
  - Running timer display
  - Task details on left
  - Submission panel on right
- Focus loss detection:
  - First violation: Warning message
  - Second violation: Auto-fail task
- Warning overlay: "Do not switch or minimize window"

### 8. **Submission Panel**
- File upload input (ZIP, PDF, DOCX)
- GitHub repository link field
- Live deployment URL (for projects)
- Notes textarea for approach explanation
- "Submit Task for Review" CTA
- Status tracking:
  - ⏳ "Pending Review"
  - ✅ "Approved + Wallet Credited"
- Animated wallet balance increment on approval

### 9. **Project Section (Tasks 16-20)**
- Larger cards for final projects
- Multi-step deliverables:
  - UI Design
  - Backend API
  - Frontend Implementation
  - Testing
  - Deployment
- Higher payouts (PKR 20,000 - 40,000)
- Mentorship badges
- Animated "Project Approved" celebration

### 10. **Portfolio & Proof Module**
- Achievement summary dashboard:
  - Total earnings
  - Completed tasks count
  - Certificates earned
- Profile links:
  - GitHub URL
  - LinkedIn URL
  - Resume upload
- Certificate display and download
- "Generate Digital Portfolio" CTA
- Additional action cards:
  - View Analytics
  - Get Job Recommendations
  - Start New Skill

### 11. **Policy & Warning Strip**
- Persistent bottom banner with animated alert icon
- Warning message: "⚠️ Do not minimize or leave this window during active tasks"
- Focus tracking notification

## Usage

### Installation
```tsx
import TaskMarketplace from './pages/Earning/TaskMarketplace';
```

### Routing
Add to your React Router configuration:
```tsx
<Route path="/earning/marketplace" element={<TaskMarketplace />} />
```

### Component Structure
```
TaskMarketplace/
├── TaskMarketplace.tsx (Main component)
├── components/
│   ├── TaskDetailView.tsx
│   ├── TaskWorkingMode.tsx
│   ├── PortfolioModule.tsx
│   ├── ActivityFeed.tsx
│   ├── SubmissionPanel.tsx
│   ├── TaskTimeline.tsx
│   ├── CurrentTaskCard.tsx
│   └── TaskMarketplaceHeader.tsx
└── README.md
```

## Design System

### Colors
- **Primary Mint Green**: `#00C896`
- **Deep Navy**: `#071952`
- **Pure White**: `#FFFFFF`
- **Soft Gray Cards**: `#F1F5F9`

### Typography
- **Headers**: Poppins (font-['Poppins'])
- **Content**: Inter (font-['Inter'])

### Animations
- Smooth transitions between views
- Sequential unlock glow animations
- Wallet increment animation with counting effect
- Micro-confetti on task/project completion (optional)
- Hover lift + soft drop shadows
- Page load fade-in
- Pulse animations for active tasks

## User Flow

### 1. Landing
User arrives at marketplace → Sees all available skills

### 2. Skill Selection
Clicks on a skill → Evaluation modal appears (if required)

### 3. Evaluation (Optional)
Takes evaluation test → Passes → Unlocks task sequence

### 4. Task Progression
Views current task → Clicks "Start Task" → Enters working mode

### 5. Working Mode
Completes task in distraction-free environment → Submits work

### 6. Review Process
Task under review → Receives feedback → Gets approved

### 7. Wallet Credit
Approval notification → Animated wallet increment → Next task unlocks

### 8. Completion
All 20 tasks done → Portfolio module appears → Generate portfolio

## Microcopy Examples

### Task Status Messages
- **Locked**: "Complete the previous task to unlock this one."
- **Evaluation Required**: "Show us what you know before you earn!"
- **Task Start Warning**: "Keep this window open — focus matters."
- **Submission Success**: "Submission received — under review."
- **Approval**: "Congratulations! Task approved and payout credited."

### Focus Loss Warnings
- **First Warning**: "⚠️ Warning: Please do not switch windows during the task. Next switch will result in task failure."
- **Auto-Fail**: "❌ Task Failed: You switched windows multiple times. Please try again."

## Admin & Escrow Features

### Reviewer Interface (Future Enhancement)
- Task review dashboard
- Comment and feedback system
- Approval/rejection workflow
- Revision requests
- Payout authorization

### Escrow System (Future Enhancement)
- Payout hold on task submission
- Automated release on approval
- Dispute resolution
- Refund handling

## Technical Notes

### State Management
The component uses React hooks for local state:
- `useState` for UI state, tasks, user progress
- `useEffect` for side effects (focus tracking, timers)
- `useNavigate` for routing

### Type Safety
Full TypeScript support with interfaces for:
- `Skill`
- `Task`
- `UserProgress`
- `Message`
- Component props

### Performance
- Lazy loading for heavy components
- Optimized animations using `framer-motion`
- Memoization for expensive calculations (can be added)

### Accessibility
- Semantic HTML
- ARIA labels (to be added)
- Keyboard navigation support (to be enhanced)
- Screen reader compatibility (to be improved)

## Future Enhancements

1. **Real API Integration**
   - Connect to backend services
   - Real-time notifications via WebSockets
   - Actual file upload to cloud storage

2. **Advanced Features**
   - Task filtering and search
   - Skill progression tracking
   - Peer review system
   - Mentor assignment
   - Live coding environment

3. **Gamification**
   - Achievements and badges
   - Leaderboards
   - Streak tracking
   - Bonus challenges

4. **Mobile Optimization**
   - Responsive design improvements
   - Native mobile app version
   - Push notifications

5. **Analytics**
   - Task completion rates
   - Time tracking
   - Earnings dashboard
   - Skill growth metrics

## Dependencies

```json
{
  "react": "^18.x",
  "react-router-dom": "^6.x",
  "framer-motion": "^10.x",
  "lucide-react": "^0.x",
  "typescript": "^5.x"
}
```

## Support

For issues or questions, contact the GradMint development team or file an issue in the repository.

---

**Built with ❤️ by the Graduation Mint Team**
