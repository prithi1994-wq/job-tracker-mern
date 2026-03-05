function JobList({ jobs }) {
  return (
    <div>
      <h3>Job Applications</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job, index) => (
            <tr key={index}>
              <td>{job.company}</td>
              <td>{job.role}</td>
              <td>{job.status}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default JobList;