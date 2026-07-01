
import React from 'react';
import { CheckCircle, Target, Clock, Award, Zap, HeartPulse, ShieldCheck, Users, Shield, Wrench, Monitor, GraduationCap, Home, Factory, ShoppingCart, Building2, FileText, Sparkles, Bug, AlertCircle, Settings, Menu, X, Plus, Edit, Trash2, Search, Filter, Download, Upload, Eye, EyeOff, Lock, Unlock, Mail, Phone, MapPin, Calendar, User, LogOut, LogIn, MoreVertical, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, ArrowRight, ArrowLeft, ExternalLink, Copy, Check, AlertTriangle, Info, HelpCircle, Star, Heart, ThumbsUp, MessageSquare, Share2, Bookmark, Flag, Trash, Archive, RotateCw, Save, Loader, Wifi, WifiOff, Volume2, VolumeX, Maximize, Minimize, Fullscreen, Grid, List, BarChart3, PieChart, TrendingUp, TrendingDown, Activity, Briefcase, DollarSign, CreditCard, ShoppingBag, Package, Truck, Navigation, Compass, Map, Layers, Database, Server, HardDrive, Cpu, Code, GitBranch, GitCommit, GitPullRequest, Github, Gitlab, Trello, Slack, Twitter, Facebook, Instagram, Linkedin, Youtube, Chrome, Smartphone, Tablet, Tv, Radio, Headphones, Mic, Camera, Video, Image, Music, Film, Play, Pause, SkipBack, SkipForward, FastForward, Rewind, Volume, Maximize2, Minimize2, Sun, Moon, Cloud, CloudRain, Wind, Droplets, Glasses, Smile, Frown, Meh, Inbox, Send, Reply, ReplyAll, Forward, ArchiveX, HeartHandshake as Handshake } from 'lucide-react';

const iconMap = {
  CheckCircle, Target, Clock, Award, Zap, HeartPulse, ShieldCheck, Users, Shield, Wrench, 
  Monitor, GraduationCap, Home, Factory, ShoppingCart, Building2, FileText, Sparkles, Bug, 
  AlertCircle, Settings, Menu, X, Plus, Edit, Trash2, Search, Filter, Download, Upload, 
  Eye, EyeOff, Lock, Unlock, Mail, Phone, MapPin, Calendar, User, LogOut, LogIn, 
  MoreVertical, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, ArrowRight, ArrowLeft, 
  ExternalLink, Copy, Check, AlertTriangle, Info, HelpCircle, Star, Heart, ThumbsUp, 
  MessageSquare, Share2, Bookmark, Flag, Trash, Archive, RotateCw, Save, Loader, Wifi, 
  WifiOff, Volume2, VolumeX, Maximize, Minimize, Fullscreen, Grid, List, BarChart3, 
  PieChart, TrendingUp, TrendingDown, Activity, Briefcase, DollarSign, CreditCard, 
  ShoppingBag, Package, Truck, Navigation, Compass, Map, Layers, Database, Server, 
  HardDrive, Cpu, Code, GitBranch, GitCommit, GitPullRequest, Github, Gitlab, Trello, 
  Slack, Twitter, Facebook, Instagram, Linkedin, Youtube, Chrome, Smartphone, Tablet, 
  Tv, Radio, Headphones, Mic, Camera, Video, Image, Music, Film, Play, Pause, SkipBack, 
  SkipForward, FastForward, Rewind, Volume, Maximize2, Minimize2, Sun, Moon, Cloud, 
  CloudRain, Wind, Droplets, Glasses, Smile, Frown, Meh, Inbox, Send, Reply, ReplyAll, 
  Forward, ArchiveX, Handshake
};

export default function IconPickerComponent({ value, onChange, label }) {
  // Use the static map to resolve the icon, with AlertCircle as the fallback
  const IconComponent = value && iconMap[value] ? iconMap[value] : AlertCircle;

  return (
    <div className="w-full">
      {label && <label className="admin-label">{label}</label>}
      <div className="flex gap-2 items-center">
        <div className="w-10 h-10 border border-[hsl(var(--admin-border))] rounded-md flex items-center justify-center bg-[hsl(var(--admin-bg))] shrink-0">
          <IconComponent className="w-5 h-5 text-[hsl(var(--foreground))]" />
        </div>
        <input 
          type="text" 
          value={value || ''} 
          onChange={(e) => onChange(e.target.value)} 
          className="admin-input flex-1"
          placeholder="e.g. Shield, Sparkles, User"
        />
      </div>
      <p className="text-xs text-muted-foreground mt-1">Use exact Lucide React component names (e.g. ShieldCheck).</p>
    </div>
  );
}
