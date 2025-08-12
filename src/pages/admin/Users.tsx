import { MdGroups } from 'react-icons/md';
const Users = () => {
  return (
    <section className="px-4 md:px-0">
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#afe8cf] text-[#121715] text-xl shadow">
          <MdGroups />
        </span>
        <h2 className="text-2xl font-bold">All users</h2>
      </div>
    </section>
  );
};

export default Users;
