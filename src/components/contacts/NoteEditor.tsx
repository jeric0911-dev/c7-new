
import { useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Edit } from 'lucide-react';

interface NoteEditorProps {
  note: string;
  isEditingNote: boolean;
  onNoteChange: (note: string) => void;
  onStartEdit: () => void;
  onFinishEdit: () => void;
  onCancelEdit: () => void;
}

const NoteEditor = ({
  note,
  isEditingNote,
  onNoteChange,
  onStartEdit,
  onFinishEdit,
  onCancelEdit
}: NoteEditorProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus only when editing starts, not on every render
  useEffect(() => {
    if (isEditingNote && textareaRef.current && document.activeElement !== textareaRef.current) {
      console.log('Focusing textarea');
      textareaRef.current.focus();
    }
  }, [isEditingNote]);

  console.log('NoteEditor render:', { note: note.length, isEditingNote });

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm text-gray-300">Private Note</label>
        {note.trim() && !isEditingNote && (
          <Button 
            onClick={onStartEdit} 
            size="sm" 
            variant="ghost" 
            className="text-gray-400 hover:text-gray-200"
          >
            <Edit size={14} />
          </Button>
        )}
      </div>
      
      {isEditingNote ? (
        <div className="space-y-2">
          <Textarea
            ref={textareaRef}
            placeholder="Add your private note about this contact..."
            value={note}
            onChange={(e) => {
              console.log('Note change:', e.target.value.length);
              onNoteChange(e.target.value);
            }}
            className="bg-black/40 border-purple-500/30 text-white placeholder:text-gray-400 min-h-[100px]"
          />
          {note.trim() && (
            <div className="flex gap-2">
              <Button 
                onClick={onFinishEdit} 
                size="sm" 
                className="bg-green-600 hover:bg-green-700"
              >
                Done
              </Button>
              <Button 
                onClick={onCancelEdit} 
                size="sm" 
                variant="outline" 
                className="border-gray-500 text-gray-300 bg-fuchsia-700 hover:bg-fuchsia-600"
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-black/40 border border-purple-500/30 rounded-md p-3 text-white min-h-[100px]">
          {note.trim() || <span className="text-gray-400">No note added yet. Click the edit icon to add one.</span>}
        </div>
      )}
    </div>
  );
};

export default NoteEditor;
