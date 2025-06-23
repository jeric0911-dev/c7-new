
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

  // Auto-focus the textarea when editing starts
  useEffect(() => {
    if (isEditingNote && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isEditingNote]);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm text-gray-300">Private Note</label>
        {note && !isEditingNote && (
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
      
      {isEditingNote || !note ? (
        <Textarea
          ref={textareaRef}
          placeholder="Add your private note about this contact..."
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          className="bg-black/40 border-purple-500/30 text-white placeholder:text-gray-400 min-h-[100px]"
        />
      ) : (
        <div className="bg-black/40 border border-purple-500/30 rounded-md p-3 text-white min-h-[100px]">
          {note}
        </div>
      )}
      
      {isEditingNote && note && (
        <div className="flex gap-2 mt-2">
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
            className="border-gray-500 text-gray-300 hover:bg-gray-800"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default NoteEditor;
