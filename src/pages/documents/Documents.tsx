import { useState } from 'react'
import { Upload, File, Trash2, Eye } from 'lucide-react'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import Badge from '@/components/common/Badge'

const mockDocuments = [
  { id: '1', name: 'Transcript.pdf', type: 'PDF', size: '2.4 MB', uploadedAt: '2024-01-15', uploadedBy: 'John Doe' },
  { id: '2', name: 'Passport.jpg', type: 'Image', size: '1.2 MB', uploadedAt: '2024-01-14', uploadedBy: 'John Doe' },
  { id: '3', name: 'SOP.docx', type: 'Document', size: '856 KB', uploadedAt: '2024-01-13', uploadedBy: 'John Doe' },
]

export default function Documents() {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    // Handle file upload
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Documents</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Manage applicant documents</p>
      </div>

      <Card>
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            dragActive
              ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
              : 'border-gray-300 dark:border-gray-600'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-lg font-medium mb-2">Drop files here or click to upload</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Support for PDF, DOC, DOCX, JPG, PNG (Max 10MB)
          </p>
          <Button>Choose Files</Button>
        </div>
      </Card>

      <Card title="Recent Documents">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Name</th>
                <th className="text-left py-3 px-4 font-semibold">Type</th>
                <th className="text-left py-3 px-4 font-semibold">Size</th>
                <th className="text-left py-3 px-4 font-semibold">Uploaded</th>
                <th className="text-left py-3 px-4 font-semibold">Uploaded By</th>
                <th className="text-left py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockDocuments.map((doc) => (
                <tr key={doc.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <File className="w-5 h-5 text-gray-400" />
                      <span className="font-medium">{doc.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge size="sm">{doc.type}</Badge>
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{doc.size}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                    {new Date(doc.uploadedAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{doc.uploadedBy}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
