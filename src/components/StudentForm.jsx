
import studentSchema from '@/lib/studentSchema'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const StudentForm = ({ addOn }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema)
  })

  const submit = (data) => {
    addOn(data)
    reset()
  }

  const inputStyle = "w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-md w-full">

      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Add Student
      </h2>

      <form
        onSubmit={handleSubmit(submit)}
        className="flex flex-col gap-4"
      >

        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Student Name
          </label>

          <input
            {...register("name")}
            placeholder="Enter the Name"
            className={inputStyle}
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.name?.message}
          </p>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>

          <input
            {...register("email")}
            type="email"
            placeholder="Enter the Email"
            className={inputStyle}
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.email?.message}
          </p>
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Age
          </label>

          <input
            {...register("age")}
            type="number"
            placeholder="Enter the Age"
            className={inputStyle}
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.age?.message}
          </p>
        </div>

        {/* Course */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Select Course
          </label>

          <select
            {...register("course")}
            className={inputStyle + " bg-white"}
          >
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
            <option value="CSBS">CSBS</option>
          </select>

          <p className="text-red-500 text-sm mt-1">
            {errors.course?.message}
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 active:scale-95 transition duration-200 shadow-md"
        >
          + Add Student
        </button>

      </form>
    </div>
  )
}

export default StudentForm
