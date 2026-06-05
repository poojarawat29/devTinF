const UserCard = ({ user }) => {
    if (!user) return null;
    const { firstName, lastName, photoUrl, age, gender, about } = user;
    return (
        <div className="card bg-base-300 w-96 shadow-xl">
            <figure className="px-5 pt-5">
                <img
                    src={user.photoURL}
                    alt={firstName}
                    className="rounded-xl h-64 w-full object-cover" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{firstName + " " + lastName}</h2>
                {age && gender && <p>{age + ", " + gender}</p>}
                <p>{about}</p>
                <div className="card-actions justify-center my-2">
                    <button className="btn btn-secondary mx-2">Ignore</button>
                    <button className="btn btn-primary mx-2">Interested</button>
                </div>
            </div>
        </div>
    )
}

export default UserCard