import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import MainLayout from '../layouts/MainLayout'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import LoadingSpinner from '../components/LoadingSpinner'
import { scoresAPI } from "../services/api";

const Dashboard = () => {
  const { user } = useAuth()
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)
  const [showScoreForm, setShowScoreForm] = useState(false)
  const [newScore, setNewScore] = useState({
    score: '',
    date: new Date().toISOString().split('T')[0],
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await scoresAPI.getMyScores();
      setScores(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleScoreChange = (e) => {
    const { name, value } = e.target
    setNewScore((prev) => ({ ...prev, [name]: value }))
  }

  const validateScore = () => {
    const newErrors = {}

    if (!newScore.score) {
      newErrors.score = 'Score is required'
    } else if (newScore.score < 1 || newScore.score > 45) {
      newErrors.score = 'Score must be between 1 and 45'
    }

    if (!newScore.date) {
      newErrors.date = 'Date is required'
    }

    if (scores.length >= 5) {
      alert("Max 5 scores allowed ❌")
      return null
    }

    return newErrors
  }

  const handleAddScore = async (e) => {
    e.preventDefault()

    const validationErrors = validateScore()
    if (validationErrors && Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    try {
      await scoresAPI.addScore({
        value: parseInt(newScore.score),
        date: newScore.date,
      });

      // 🔥 RESET FORM
      setNewScore({
        score: '',
        date: new Date().toISOString().split('T')[0],
      });

      loadData();
      setShowScoreForm(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteScore = async (id) => {
    await scoresAPI.deleteScore(id);
    loadData();
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="py-20">
          <LoadingSpinner size="lg" />
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* ✅ Welcome */}
        <h1 className="text-4xl font-bold mb-6">
          Welcome back, {user?.email} 👋
        </h1>

        <Card>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">My Scores ({scores.length}/5)</h2>
            {scores.length < 5 && (
              <Button onClick={() => setShowScoreForm(!showScoreForm)}>
                {showScoreForm ? 'Cancel' : '+ Add Score'}
              </Button>
            )}
          </div>

          {showScoreForm && (
            <form onSubmit={handleAddScore}>
              <Input
                label="Score"
                type="number"
                name="score"
                value={newScore.score}
                onChange={handleScoreChange}
              />
              <Input
                label="Date"
                type="date"
                name="date"
                value={newScore.date}
                onChange={handleScoreChange}
              />
              <Button type="submit">Save</Button>
            </form>
          )}

          {scores.length === 0 ? (
            <p>No scores yet</p>
          ) : (
            scores.map((score) => (
              <div key={score.id} className="flex justify-between p-3 border mb-2">
                <span>{score.value}</span>
                <Button onClick={() => handleDeleteScore(score.id)}>Delete</Button>
              </div>
            ))
          )}
        </Card>

      </div>
    </MainLayout>
  )
}

export default Dashboard
// import { useState, useEffect } from 'react'
// import { useAuth } from '../hooks/useAuth'
// import MainLayout from '../layouts/MainLayout'
// import Card from '../components/Card'
// import Button from '../components/Button'
// import Input from '../components/Input'
// import LoadingSpinner from '../components/LoadingSpinner'
// //import { mockScores, mockCharities } from '../services/mockData'
// //import { getScores, addScore, deleteScore } from "../services/scoreService";
// import { scoresAPI } from "../services/api";
// const Dashboard = () => {
//   const { user } = useAuth()
//   const [scores, setScores] = useState([])
//   const [charities, setCharities] = useState([])
//   const [selectedCharity, setSelectedCharity] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [showScoreForm, setShowScoreForm] = useState(false)
//   const [newScore, setNewScore] = useState({
//     score: '',
//     date: new Date().toISOString().split('T')[0],
//   })
//   const [errors, setErrors] = useState({})

//   useEffect(() => {
//     loadData()
//   }, [])

//   // const loadData = async () => {
//   //   setLoading(true)
//   //   try {
//   //     // Mock API calls - replace with actual API
//   //     await new Promise((resolve) => setTimeout(resolve, 500))
//   //     setScores(mockScores)
//   //     setCharities(mockCharities)
//   //     setSelectedCharity(mockCharities[0])
//   //   } catch (error) {
//   //     console.error('Error loading data:', error)
//   //   } finally {
//   //     setLoading(false)
//   //   }
//   // }
//   const loadData = async () => {
//   setLoading(true);
//   try {
//     const res = await scoresAPI.getMyScores();
//     setScores(res.data);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     setLoading(false);
//   }
// };

//   const handleScoreChange = (e) => {
//     const { name, value } = e.target
//     setNewScore((prev) => ({ ...prev, [name]: value }))
//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: '' }))
//     }
//   }

//   const validateScore = () => {
//     const newErrors = {}
    
//     if (!newScore.score) {
//       newErrors.score = 'Score is required'
//     } else if (newScore.score < 1 || newScore.score > 45) {
//       newErrors.score = 'Score must be between 1 and 45'
//     }
    
//     if (!newScore.date) {
//       newErrors.date = 'Date is required'
//     }
    
//     // Check for duplicate date
//     const dateExists = scores.some((s) => s.date === newScore.date)
//     if (dateExists) {
//       newErrors.date = 'You already have a score for this date'
//     }
    
//     return newErrors
//   }

//   // const handleAddScore = async (e) => {
//   //   e.preventDefault()
    
//   //   const newErrors = validateScore()
//   //   if (Object.keys(newErrors).length > 0) {
//   //     setErrors(newErrors)
//   //     return
//   //   }
    
//   //   if (scores.length >= 5) {
//   //     alert('You can only have 5 scores. Please delete one to add a new score.')
//   //     return
//   //   }
    
//   //   try {
//   //     // Mock API call
//   //     const scoreToAdd = {
//   //       id: Date.now(),
//   //       score: parseInt(newScore.score),
//   //       date: newScore.date,
//   //       userId: user.id,
//   //     }
      
//   //     setScores([scoreToAdd, ...scores])
//   //     setNewScore({ score: '', date: new Date().toISOString().split('T')[0] })
//   //     setShowScoreForm(false)
//   //     setErrors({})
//   //   } catch (error) {
//   //     console.error('Error adding score:', error)
//   //     alert('Failed to add score. Please try again.')
//   //   }
//   // }
// const handleAddScore = async (e) => {
//   e.preventDefault();

//   try {
//     await scoresAPI.addScore({
//       value: parseInt(newScore.score),
//       date: newScore.date,
//     });

//     loadData();
//     setShowScoreForm(false);
//   } catch (error) {
//     console.log(error);
//   }
// };
//   // const handleDeleteScore = async (scoreId) => {
//   //   if (!confirm('Are you sure you want to delete this score?')) return
    
//   //   try {
//   //     // Mock API call
//   //     setScores(scores.filter((s) => s.id !== scoreId))
//   //   } catch (error) {
//   //     console.error('Error deleting score:', error)
//   //     alert('Failed to delete score. Please try again.')
//   //   }
//   // }
//   const handleDeleteScore = async (id) => {
//   await scoresAPI.deleteScore(id);
//   loadData();
// };

//   const handleCharitySelect = async (charity) => {
//     try {
//       // Mock API call
//       setSelectedCharity(charity)
//       alert(`You are now supporting ${charity.name}!`)
//     } catch (error) {
//       console.error('Error selecting charity:', error)
//       alert('Failed to select charity. Please try again.')
//     }
//   }

//   if (loading) {
//     return (
//       <MainLayout>
//         <div className="py-20">
//           <LoadingSpinner size="lg" />
//         </div>
//       </MainLayout>
//     )
//   }

//   return (
//     <MainLayout>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Welcome Section */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold text-gray-900 mb-2">
//   Welcome back, {user?.email} 👋
// </h1>
//           <p className="text-gray-600">Manage your scores and track your impact</p>
//         </div>

//         {/* Subscription Status */}
//         <Card className="mb-8 bg-gradient-to-r from-primary-50 to-secondary-50">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
//             <div>
//               <h2 className="text-2xl font-bold mb-2">Subscription Status</h2>
//               {user.subscription ? (
//                 <>
//                   <p className="text-gray-700">
//                     Plan: <span className="font-semibold capitalize">{user.subscription.plan}</span>
//                   </p>
//                   <p className="text-gray-700">
//                     Status: <span className="font-semibold text-green-600">{user.subscription.status}</span>
//                   </p>
//                   <p className="text-gray-700">
//                     Next billing: {new Date(user.subscription.nextBilling).toLocaleDateString()}
//                   </p>
//                 </>
//               ) : (
//                 <p className="text-gray-700">No active subscription</p>
//               )}
//             </div>
//             <Button variant="outline" className="mt-4 md:mt-0">
//               {user.subscription ? 'Manage Subscription' : 'Subscribe Now'}
//             </Button>
//           </div>
//         </Card>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Scores Section */}
//           <div className="lg:col-span-2">
//             <Card>
//               <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-2xl font-bold">My Scores ({scores.length}/5)</h2>
//                 {scores.length < 5 && (
//                   <Button
//                     variant="primary"
//                     size="sm"
//                     onClick={() => setShowScoreForm(!showScoreForm)}
//                   >
//                     {showScoreForm ? 'Cancel' : '+ Add Score'}
//                   </Button>
//                 )}
//               </div>

//               {showScoreForm && (
//                 <Card className="mb-6 bg-gray-50">
//                   <h3 className="text-lg font-semibold mb-4">Add New Score</h3>
//                   <form onSubmit={handleAddScore}>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                       <Input
//                         label="Score (1-45)"
//                         type="number"
//                         name="score"
//                         value={newScore.score}
//                         onChange={handleScoreChange}
//                         min="1"
//                         max="45"
//                         placeholder="Enter your score"
//                         error={errors.score}
//                         required
//                       />
//                       <Input
//                         label="Date"
//                         type="date"
//                         name="date"
//                         value={newScore.date}
//                         onChange={handleScoreChange}
//                         max={new Date().toISOString().split('T')[0]}
//                         error={errors.date}
//                         required
//                       />
//                     </div>
//                     <Button type="submit" variant="primary" size="sm" className="mt-4">
//                       Save Score
//                     </Button>
//                   </form>
//                 </Card>
//               )}

//               {scores.length === 0 ? (
//                 <div className="text-center py-12 text-gray-500">
//                   <div className="text-6xl mb-4">⛳</div>
//                   <p>No scores yet. Add your first score to get started!</p>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   {scores.map((score) => (
//                     <div
//                       key={score.id}
//                       className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
//                     >
//                       <div>
//                         <p className="text-3xl font-bold text-primary-600">{score.value}</p>
//                         <p className="text-sm text-gray-600">
//                           {new Date(score.date).toLocaleDateString('en-US', {
//                             year: 'numeric',
//                             month: 'long',
//                             day: 'numeric',
//                           })}
//                         </p>
//                       </div>
//                       <Button
//                         variant="danger"
//                         size="sm"
//                         onClick={() => handleDeleteScore(score.id)}
//                       >
//                         Delete
//                       </Button>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </Card>

//             {/* Participation Info */}
//             <Card className="mt-8">
//               <h2 className="text-2xl font-bold mb-4">Monthly Draw</h2>
//               <div className="grid grid-cols-3 gap-4 text-center">
//                 <div>
//                   <p className="text-3xl font-bold text-primary-600">{scores.length}</p>
//                   <p className="text-sm text-gray-600">Your Entries</p>
//                 </div>
//                 <div>
//                   <p className="text-3xl font-bold text-secondary-600">1,247</p>
//                   <p className="text-sm text-gray-600">Total Entries</p>
//                 </div>
//                 <div>
//                   <p className="text-3xl font-bold text-green-600">$8,000</p>
//                   <p className="text-sm text-gray-600">Prize Pool</p>
//                 </div>
//               </div>
//               <div className="mt-6 p-4 bg-primary-50 rounded-lg">
//                 <p className="text-sm text-gray-700">
//                   <strong>Next Draw:</strong> April 30, 2026
//                 </p>
//                 <p className="text-sm text-gray-700 mt-1">
//                   Each score you submit is an entry into the monthly draw!
//                 </p>
//               </div>
//             </Card>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-8">
//             {/* Selected Charity */}
//             <Card>
//               <h2 className="text-xl font-bold mb-4">Your Charity</h2>
//               {selectedCharity ? (
//                 <div className="text-center">
//                   <div className="text-5xl mb-3">{selectedCharity.logo}</div>
//                   <h3 className="font-semibold text-lg mb-2">{selectedCharity.name}</h3>
//                   <p className="text-sm text-gray-600 mb-4">{selectedCharity.description}</p>
//                   <Button variant="outline" size="sm" fullWidth>
//                     Change Charity
//                   </Button>
//                 </div>
//               ) : (
//                 <div className="text-center text-gray-500">
//                   <p className="mb-4">No charity selected</p>
//                   <Button variant="primary" size="sm" fullWidth>
//                     Select Charity
//                   </Button>
//                 </div>
//               )}
//             </Card>

//             {/* Available Charities */}
//             <Card>
//               <h2 className="text-xl font-bold mb-4">Available Charities</h2>
//               <div className="space-y-3">
//                 {charities.map((charity) => (
//                   <div
//                     key={charity.id}
//                     className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
//                       selectedCharity?.id === charity.id
//                         ? 'border-primary-500 bg-primary-50'
//                         : 'border-gray-200 hover:border-primary-300'
//                     }`}
//                     onClick={() => handleCharitySelect(charity)}
//                   >
//                     <div className="flex items-center">
//                       <span className="text-2xl mr-3">{charity.logo}</span>
//                       <div className="flex-1">
//                         <p className="font-semibold text-sm">{charity.name}</p>
//                         <p className="text-xs text-gray-600">{charity.description}</p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </Card>

//             {/* Impact Stats */}
//             <Card className="bg-gradient-to-br from-green-50 to-green-100">
//               <h2 className="text-xl font-bold mb-4">Your Impact</h2>
//               <div className="space-y-3">
//                 <div>
//                   <p className="text-2xl font-bold text-green-600">$24</p>
//                   <p className="text-sm text-gray-600">Total Donated</p>
//                 </div>
//                 <div>
//                   <p className="text-2xl font-bold text-green-600">3</p>
//                   <p className="text-sm text-gray-600">Months Active</p>
//                 </div>
//               </div>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   )
// }

// export default Dashboard
