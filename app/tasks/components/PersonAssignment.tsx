'use client'

import { useState, useEffect, useCallback } from 'react'
import { Person } from '@/types'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { User, UserCheck } from 'lucide-react'
import { usePeople } from '@/hooks/usePeople'
import { UI_CONSTANTS } from '@/lib/constants'
import { getFirstName } from '@/lib/taskUtils'

interface PersonAssignmentProps {
  currentAssignee?: Person
  onAssign: (personId: number | null) => void
  disabled?: boolean
}

export default function PersonAssignment({ 
  currentAssignee, 
  onAssign,
  disabled = false
}: PersonAssignmentProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { people, loading, fetchPeople } = usePeople()

  // Fetch people when dialog opens
  useEffect(() => {
    if (isOpen && people.length === 0) {
      fetchPeople()
    }
  }, [isOpen, people.length, fetchPeople])

  const handleAssign = useCallback((person: Person | null) => {
    onAssign(person?.id || null)
    setIsOpen(false)
  }, [onAssign])

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={`${UI_CONSTANTS.BUTTON_SIZES.SMALL} border-border hover:bg-accent hover:text-accent-foreground`}
          disabled={disabled}
        >
          {currentAssignee ? (
            <div className="flex items-center gap-1">
              <span>{currentAssignee.avatar}</span>
              <span className="hidden sm:inline">
                {getFirstName(currentAssignee.name)}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span className="hidden sm:inline">Assign</span>
            </div>
          )}
        </Button>
      </DialogTrigger>
      
      <DialogContent className="bg-card border-border max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-card-foreground">Assign Task</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-2">
          {loading ? (
            <div className="text-center py-4 text-muted-foreground">
              Loading people...
            </div>
          ) : (
            <>
              {/* Unassign option */}
              <button
                onClick={() => handleAssign(null)}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors text-left"
              >
                <div className={`${UI_CONSTANTS.AVATAR_SIZE} bg-muted rounded-full flex items-center justify-center`}>
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-foreground">Unassigned</div>
                  <div className="text-xs text-muted-foreground">Remove assignment</div>
                </div>
                {!currentAssignee && (
                  <UserCheck className="h-4 w-4 text-primary" />
                )}
              </button>
              
              {/* People list */}
              {people.map((person) => (
                <button
                  key={person.id}
                  onClick={() => handleAssign(person)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors text-left"
                >
                  <div className={`${UI_CONSTANTS.AVATAR_SIZE} bg-primary/10 rounded-full flex items-center justify-center text-lg`}>
                    {person.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{person.name}</div>
                    <div className="text-xs text-muted-foreground">{person.email}</div>
                  </div>
                  {currentAssignee?.id === person.id && (
                    <UserCheck className="h-4 w-4 text-primary" />
                  )}
                </button>
              ))}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
} 