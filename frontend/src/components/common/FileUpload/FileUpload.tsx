import React, { useState } from "react";

interface FileItem {
  id: number;
  name: string;
  size: string;
  date: string;
}

const FileUpload: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [search, setSearch] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    
    const uploaded = Array.from(e.target.files).map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: (file.size / 1024).toFixed(2) + " KB",
      date: new Date().toLocaleDateString("en-US", { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
    }));
    setFiles((prev) => [...prev, ...uploaded]);
  };

  const handleDelete = (id: number) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 p-10 font-sans space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Your Files</h2>
          <p className="text-gray-400 font-medium">Manage and organize your attachments</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-500 transition-colors"></i>
            <input
              type="text"
              placeholder="Filter files..."
              className="pl-10 pr-4 py-3 bg-gray-50 border border-transparent focus:border-blue-100 rounded-2xl outline-none transition-all w-64 text-sm font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <label className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all active:scale-95 cursor-pointer flex items-center space-x-2">
            <i className="fa-solid fa-cloud-arrow-up"></i>
            <span>Upload File</span>
            <input type="file" multiple className="hidden" onChange={handleChange} />
          </label>
        </div>
      </div>

      <div className="min-h-[400px]">
        {files.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center space-y-6">
            <div className="w-24 h-24 bg-blue-50 text-blue-200 rounded-full flex items-center justify-center">
               <i className="fa-solid fa-paperclip text-5xl"></i>
            </div>
            <div className="space-y-2 max-w-sm mx-auto">
              <p className="text-xl font-bold text-gray-800">No attachments yet</p>
              <p className="text-gray-400 leading-relaxed">
                Management of your important files in MoreNote starts here. 
                Click the button above to upload your first attachment.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-gray-50">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Name</th>
                  <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Size</th>
                  <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Uploaded</th>
                  <th className="px-8 py-4 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredFiles.map((file) => (
                  <tr key={file.id} className="group hover:bg-blue-50/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100/50 flex items-center justify-center text-blue-600">
                          <i className="fa-solid fa-file-invoice"></i>
                        </div>
                        <span className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{file.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-gray-500 font-medium text-sm">{file.size}</td>
                    <td className="px-8 py-5 text-gray-500 font-medium text-sm">{file.date}</td>
                    <td className="px-8 py-5 text-right">
                      <button
                        className="w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
                        onClick={() => handleDelete(file.id)}
                      >
                        <i className="fa-solid fa-trash-can text-sm"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredFiles.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-8 py-20 text-center text-gray-300 italic font-medium">
                      No matching files found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
