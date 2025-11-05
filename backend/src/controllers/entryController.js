const Entry = require('../models/Entry');

exports.createEntry = async (req,res,next) => {
  try{
    const payload = req.body;
    const entry = await Entry.create({ ...payload, user: req.user.id });
    const io = req.app.get('io');
    if(io) io.to(`user:${req.user.id}`).emit('entry:created', entry);
    res.status(201).json({ entry });
  } catch(err){ next(err); }
};

exports.listEntries = async (req,res,next) => {
  try{
    const { start, end } = req.query;
    const q = { user: req.user.id };
    if(start || end){
      q.date = {};
      if(start) q.date.$gte = new Date(start);
      if(end) q.date.$lte = new Date(end);
    }
    const entries = await Entry.find(q).sort({ date: -1 }).limit(100);
    res.json({ entries });
  } catch(err){ next(err); }
};

exports.getEntry = async (req,res,next) => {
  try{
    const entry = await Entry.findOne({ _id: req.params.id, user: req.user.id });
    if(!entry) return res.status(404).json({ message: 'Not found' });
    res.json({ entry });
  } catch(err){ next(err); }
};

exports.stats = async (req,res,next) => {
  try{
    // simple aggregation: average metrics over last N days (default 30)
    const days = parseInt(req.query.days || '30', 10);
    const since = new Date();
    since.setDate(since.getDate() - days);
    const agg = await Entry.aggregate([
      { $match: { user: req.user._id || req.user.id ? (typeof req.user._id === 'undefined' ? require('mongoose').Types.ObjectId(req.user.id) : req.user._id) : null, date: { $gte: since } } },
      { $group: {
        _id: null,
        avgCalories: { $avg: '$metrics.calories' },
        avgSteps: { $avg: '$metrics.steps' },
        avgSleep: { $avg: '$metrics.sleepHours' },
        avgWeight: { $avg: '$metrics.weight' },
        count: { $sum: 1 }
      } }
    ]);
    res.json({ stats: agg[0] || {} });
  } catch(err){ next(err); }
};
