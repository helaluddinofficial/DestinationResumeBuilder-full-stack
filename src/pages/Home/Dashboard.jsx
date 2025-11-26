import { useState } from "react"
import axiosInstance from "../../utils/axiosInstance"
import { API_PATHS } from "../../utils/apiPaths"
import { useEffect } from "react"
import DashboardLayout from "../../../layouts/DashboardLayout"
import { Plus } from "lucide-react"
import ResumeSummaryCard from "../ResumeTemplates/ResumeSummaryCard"
import moment from "moment"
import { Navigate, useNavigate } from "react-router-dom"


const Dashboard = () => {
  const [openOuthModal, setOpenOuthModal] = useState(false)
  const [resumeAll, setResumeAll] = useState([])
  const naviagate = useNavigate()
  const fetchAllResume = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_ALL_RESUME)
      setResumeAll(response.data || [])
    } catch (error) {
      console.error("Failed to fetch resume", error)
    }


  }
  useEffect(() => {
    // fetch resumes regardless of authentication (public endpoint)
    fetchAllResume()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3   ">
        <div className="m-5
         bg-gray-200 border-b-gray-500 h-100 items-center flex flex-col justify-center rounded-2xl shadow-md" onClick={() => setOpenOuthModal(!openOuthModal)}>
          <div className="flex justify-center items-center bg-purple-300 rounded-2xl  h-20 w-20  "> <Plus className="justify-center text-red-500" /></div>
          <h3>Add New Resume</h3>

        </div>
        {resumeAll.map((resume) => (
          <ResumeSummaryCard
            key={resume?._id}
            imgUrl={resume?.tumnailLink || null}
            title={resume.title}
            lastUpdated={resume?.updated_at ? moment(resume.updated_at).format("Do MMM YYYY") : ""}
            onSelect={() => naviagate(`/resume/${resume?._id}`)}
          />
        ))}

      </div>



    </DashboardLayout>
  )
}

export default Dashboard
