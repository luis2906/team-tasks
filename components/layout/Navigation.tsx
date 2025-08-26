import Link from 'next/link'
import { ThemeToggle } from '@/components/theme/ThemeToggle'
import { UI_CONSTANTS } from '@/lib/constants'

export default function Navigation() {
  return (
    <nav className="bg-background shadow-sm border-b border-border">
      <div className={`${UI_CONSTANTS.CONTAINER_MAX_WIDTH} mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className={`${UI_CONSTANTS.FLEX_LAYOUTS.BETWEEN} ${UI_CONSTANTS.NAVIGATION_HEIGHT}`}>
          <div className={UI_CONSTANTS.FLEX_LAYOUTS.CENTER_ITEMS}>
            <Link href="/" className="text-xl font-bold text-foreground">
              Team Tasks
            </Link>
          </div>
          
          <div className={`${UI_CONSTANTS.FLEX_LAYOUTS.CENTER_ITEMS} ${UI_CONSTANTS.SPACING.EXTRA_LARGE}`}>
            <Link 
              href="/" 
              className={UI_CONSTANTS.TEXT_STYLES.NAV_LINK}
            >
              Home
            </Link>
            <Link 
              href="/tasks" 
              className={UI_CONSTANTS.TEXT_STYLES.NAV_LINK}
            >
              Tasks
            </Link>
            <Link 
              href="/about" 
              className={UI_CONSTANTS.TEXT_STYLES.NAV_LINK}
            >
              About
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
} 