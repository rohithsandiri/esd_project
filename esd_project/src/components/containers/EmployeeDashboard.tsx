import React, { useEffect, useMemo, useState } from 'react';
import { HTTPUtils } from '../../utils/httpUtils';
import { useAuth } from '../../context/AuthContext';
import styled from 'styled-components';

// Styled Components
const DashboardContainer = styled.div`
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e0e0e0;
`;

const Title = styled.h2`
  margin: 0;
  color: #333;
  font-size: 24px;
`;

const LogoutButton = styled.button`
  background-color: #f44336;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #d32f2f;
  }
`;

const FiltersSection = styled.section`
  background: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const FiltersContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 160px;
`;

const FilterLabel = styled.label`
  font-size: 14px;
  margin-bottom: 4px;
  color: #555;
  font-weight: 500;
`;

const Select = styled.select`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 100%;
  
  &:focus {
    outline: none;
    border-color: #4a90e2;
    box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
  }
`;

const Button = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  background-color: #4a90e2;
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  height: 36px;
  align-self: flex-end;
  
  &:hover {
    background-color: #357abd;
  }
  
  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled(Button)`
  background-color: #f0f0f0;
  color: #333;
  
  &:hover {
    background-color: #e0e0e0;
  }
`;

const TableContainer = styled.div`
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  max-height: calc(100vh - 300px);
  overflow-y: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;

const TableHeader = styled.thead`
  position: sticky;
  top: 0;
  background-color: #f5f5f5;
  z-index: 10;
`;

const TableHeaderCell = styled.th`
  padding: 12px 16px;
  text-align: left;
  font-weight: 600;
  color: #444;
  background-color: #f5f5f5;
  border-bottom: 2px solid #e0e0e0;
  position: sticky;
  top: 0;
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: #f9f9f9;
  }
  
  &:hover {
    background-color: #f0f7ff;
  }
`;

const TableCell = styled.td`
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
  color: #333;
`;

const ActionCell = styled(TableCell)`
  display: flex;
  gap: 8px;
  padding: 8px 16px;
`;

const SelectButton = styled.button<{ selected: boolean }>`
  padding: 6px 12px;
  border: 1px solid ${props => props.selected ? '#2e7d32' : '#4a90e2'};
  background-color: ${props => props.selected ? '#2e7d32' : 'white'};
  color: ${props => props.selected ? 'white' : '#4a90e2'};
  border-radius: 4px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  font-weight: 500;
  transition: all 0.2s;
  opacity: ${props => props.disabled ? 0.6 : 1};
  
  &:hover:not(:disabled) {
    background-color: ${props => props.selected ? '#1b5e20' : '#e3f2fd'};
  }
`;

const RejectButton = styled(SelectButton)`
  border-color: #d32f2f;
  color: ${props => props.selected ? 'white' : '#d32f2f'};
  background-color: ${props => props.selected ? '#d32f2f' : 'white'};
  
  &:hover:not(:disabled) {
    background-color: ${props => props.selected ? '#b71c1c' : '#ffebee'};
  }
`;

const StatusBadge = styled.span<{ status?: string }>`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: capitalize;
  background-color: ${props => {
    switch(props.status) {
      case 'SELECTED': return '#e8f5e9';
      case 'REJECTED': return '#ffebee';
      case 'APPLIED': return '#e3f2fd';
      default: return '#f5f5f5';
    }
  }};
  color: ${props => {
    switch(props.status) {
      case 'SELECTED': return '#2e7d32';
      case 'REJECTED': return '#d32f2f';
      case 'APPLIED': return '#1976d2';
      default: return '#757575';
    }
  }};
`;

const LoadingMessage = styled.div`
  padding: 20px;
  text-align: center;
  color: #666;
  font-style: italic;
`;

const ErrorMessage = styled.div`
  padding: 12px;
  background-color: #ffebee;
  color: #c62828;
  border-radius: 4px;
  margin-bottom: 16px;
  border-left: 4px solid #c62828;
`;

type Offer = { id: number; organisation: string; title: string; minGrade?: string; domain?: string; specialisation?: string };
type Student = { 
  id: number; 
  name: string; 
  grade?: string; 
  cgpa?: number; 
  domain?: string; 
  specialisation?: string; 
  applied?: boolean;
  status?: string;
};

const EmployeeDashboard: React.FC = () => {
  const { logout } = useAuth();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<number | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [filterGrade, setFilterGrade] = useState<string>('');
  const [filterSpec, setFilterSpec] = useState<string>('');
  const [filterDomain, setFilterDomain] = useState<string>('');
  const [showApplied, setShowApplied] = useState<boolean | ''>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Static defaults
  const gradeOptions = ['A','B','C','D','E','F'];
  const defaultDomainOptions = ['CSE','IT','ECE'];
  const defaultSpecOptions = ['AI','DS','SE'];

  // Derive options from current data (offers and students) for better UX
  const domainOptions = useMemo(() => {
    const fromStudents = students.map(s => s.domain).filter(Boolean) as string[];
    const fromOffers = offers.map(o => o.domain).filter(Boolean) as string[];
    const set = new Set<string>([...defaultDomainOptions, ...fromStudents, ...fromOffers]);
    return Array.from(set);
  }, [students, offers]);

  const specOptions = useMemo(() => {
    const fromStudents = students.map(s => s.specialisation).filter(Boolean) as string[];
    const fromOffers = offers.map(o => o.specialisation).filter(Boolean) as string[];
    const set = new Set<string>([...defaultSpecOptions, ...fromStudents, ...fromOffers]);
    return Array.from(set);
  }, [students, offers]);

  useEffect(() => {
    const fetchOffers = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await HTTPUtils.get('/api/offers');
        setOffers(Array.isArray(data) ? data : []);
        if (Array.isArray(data) && data.length > 0) setSelectedOffer(data[0].id);
      } catch (err: any) {
        setError(err?.message || 'Failed to load offers');
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, []);

  // Load all students when component mounts or offer changes
  const loadStudents = async () => {
    if (!selectedOffer) return;
    setLoading(true);
    setError(null);
    try {
      // Fetch all students for this offer without any filters
      const data = await HTTPUtils.get(`/api/offers/${selectedOffer}/students`);
      setStudents(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  // Apply frontend filters to the student list
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      // Filter by grade
      if (filterGrade && student.grade !== filterGrade) return false;
      
      // Filter by specialization
      if (filterSpec && student.specialisation !== filterSpec) return false;
      
      // Filter by domain
      if (filterDomain && student.domain !== filterDomain) return false;
      
      // Filter by application status
      if (showApplied !== '' && student.applied !== (showApplied === true)) return false;
      
      return true;
    });
  }, [students, filterGrade, filterSpec, filterDomain, showApplied]);

  // Load students when selectedOffer changes
  useEffect(() => {
    loadStudents();
  }, [selectedOffer]);

  const updateStudentStatus = async (studentId: number, status: 'SELECTED' | 'REJECTED') => {
    if (!selectedOffer) {
      const errorMsg = 'No offer selected';
      console.error(errorMsg);
      setError(errorMsg);
      return false;
    }
    
    const action = status === 'SELECTED' ? 'select' : 'reject';
    const actionText = status === 'SELECTED' ? 'select' : 'reject';
    
    // Find the student to check if they've applied
    const student = students.find(s => s.id === studentId);
    if (!student) {
      console.error(`Student with ID ${studentId} not found in the current list`);
      setError('Student not found in the current list');
      return;
    }
    
    console.log(`Student ${studentId} - Applied: ${student.applied}, Status: ${student.status}`);
    
    if (!student.applied) {
      const errorMsg = `Student ${studentId} has not applied for this position`;
      console.error(errorMsg);
      setError(errorMsg);
      return;
    }
    
    if (!confirm(`Are you sure you want to ${actionText} this student?`)) {
      console.log('User cancelled the action');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const requestBody = { studentId };
      const requestBodyStr = JSON.stringify(requestBody);
      // Update the URL to match the backend's expected format
      const url = `http://localhost:8080/api/offers/${selectedOffer}/${action}`;
      
      console.log('Sending request to:', url);
      console.log('Request body:', requestBodyStr);
      
      const startTime = Date.now();
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: requestBodyStr,
        credentials: 'include' // Include cookies for authentication
      });
      
      const responseTime = Date.now() - startTime;
      console.log(`Response received in ${responseTime}ms`);
      
      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
          console.error('Error response:', errorData);
        } catch (e) {
          console.error('Failed to parse error response:', e);
          errorData = { message: `HTTP ${response.status} ${response.statusText}` };
        }
        throw new Error(errorData.message || `Failed to update student status: ${response.statusText}`);
      }
      
      // If we get here, the update was successful
      const result = await response.json().catch(() => ({}));
      console.log('Update successful:', result);
      
      // Update the local state to reflect the change
      setStudents(prevStudents => 
        prevStudents.map(s => 
          s.id === studentId ? { ...s, status } : s
        )
      );
      
      console.log(`Successfully updated status for student ${studentId} to ${status}`);
      return true;
      
    } catch (err: any) {
      let errorMessage = `Failed to ${actionText} student`;
      
      // Handle specific error cases
      if (err.message.includes('has not applied') || err.message.includes('NOT_APPLIED')) {
        errorMessage = 'Cannot update status: Student has not applied for this position';
      } else if (err.message.includes('404')) {
        errorMessage = 'Server endpoint not found. Please check the API URL.';
      }
      
      console.error('Error details:', {
        error: err,
        name: err?.name,
        message: err?.message,
        stack: process.env.NODE_ENV === 'development' ? err?.stack : undefined
      });
      
      setError(errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Handle student selection
  const onSelectStudent = async (studentId: number) => {
    const student = students.find(s => s.id === studentId);
    if (!student) {
      setError('Student not found');
      return;
    }
    
    if (!student.applied) {
      setError('Cannot select a student who has not applied');
      return;
    }
    
    try {
      await updateStudentStatus(studentId, 'SELECTED');
    } catch (error) {
      // Error will be handled by updateStudentStatus
    }
  };

  const onRejectStudent = async (studentId: number) => {
    const student = students.find(s => s.id === studentId);
    if (!student) {
      setError('Student not found');
      return;
    }
    
    if (!student.applied) {
      setError('Cannot reject a student who has not applied');
      return;
    }
    
    try {
      await updateStudentStatus(studentId, 'REJECTED');
    } catch (error) {
      // Error will be handled by updateStudentStatus
    }
  };

  return (
    <DashboardContainer>
      <Header>
        <Title>Employee Dashboard</Title>
        <LogoutButton onClick={() => logout()}>Logout</LogoutButton>
      </Header>

      <FiltersSection>
        <FiltersContainer>
          <FilterGroup>
            <FilterLabel>Offer</FilterLabel>
            <Select 
              value={selectedOffer ?? ''} 
              onChange={e => setSelectedOffer(Number(e.target.value) || null)}
            >
              {offers.map(o => (
                <option key={o.id} value={o.id}>
                  {o.organisation} — {o.title}
                </option>
              ))}
            </Select>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel>Grade</FilterLabel>
            <Select 
              value={filterGrade} 
              onChange={e => setFilterGrade(e.target.value)}
            >
              <option value="">All Grades</option>
              {gradeOptions.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </Select>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel>Specialization</FilterLabel>
            <Select 
              value={filterSpec} 
              onChange={e => setFilterSpec(e.target.value)}
            >
              <option value="">All Specializations</option>
              {specOptions.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel>Domain</FilterLabel>
            <Select 
              value={filterDomain} 
              onChange={e => setFilterDomain(e.target.value)}
            >
              <option value="">All Domains</option>
              {domainOptions.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </Select>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel>Application Status</FilterLabel>
            <Select 
              value={String(showApplied)} 
              onChange={e => setShowApplied(
                e.target.value === 'true' ? true : 
                e.target.value === 'false' ? false : ''
              )}
            >
              <option value="">All Students</option>
              <option value="true">Applied Only</option>
              <option value="false">Not Applied</option>
            </Select>
          </FilterGroup>
          
          <Button onClick={loadStudents}>Apply Filters</Button>
          <SecondaryButton 
            onClick={() => { 
              setFilterGrade(''); 
              setFilterSpec(''); 
              setFilterDomain(''); 
              setShowApplied(''); 
            }}
          >
            Clear All
          </SecondaryButton>
        </FiltersContainer>
      </FiltersSection>

      {loading && <LoadingMessage>Loading students...</LoadingMessage>}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <TableContainer>
        <Table>
          <TableHeader>
            <tr>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Grade</TableHeaderCell>
              <TableHeaderCell>CGPA</TableHeaderCell>
              <TableHeaderCell>Domain</TableHeaderCell>
              <TableHeaderCell>Specialization</TableHeaderCell>
              <TableHeaderCell>Applied</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Actions</TableHeaderCell>
            </tr>
          </TableHeader>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <TableCell colSpan={8} style={{ textAlign: 'center', padding: '20px' }}>
                  {loading ? 'Loading...' : 'No students found matching the selected filters'}
                </TableCell>
              </tr>
            ) : (
              filteredStudents.map(s => (
                <TableRow key={s.id}>
                  <TableCell>{s.name}</TableCell>
                  <TableCell>{s.grade || '-'}</TableCell>
                  <TableCell>{s.cgpa || '-'}</TableCell>
                  <TableCell>{s.domain || '-'}</TableCell>
                  <TableCell>{s.specialisation || '-'}</TableCell>
                  <TableCell>{s.applied ? '✅' : '❌'}</TableCell>
                  <TableCell>
                    <StatusBadge status={s.status}>
                      {s.applied ? (s.status || 'APPLIED').toLowerCase() : 'not applied'}
                    </StatusBadge>
                  </TableCell>
                  <ActionCell>
                    <SelectButton
                      onClick={() => onSelectStudent(s.id)}
                      disabled={!s.applied || s.status === 'SELECTED'}
                      selected={s.status === 'SELECTED'}
                    >
                      {s.status === 'SELECTED' ? 'Selected' : 'Select'}
                    </SelectButton>
                    <RejectButton
                      onClick={() => onRejectStudent(s.id)}
                      disabled={!s.applied || s.status === 'REJECTED'}
                      selected={s.status === 'REJECTED'}
                    >
                      {s.status === 'REJECTED' ? 'Rejected' : 'Reject'}
                    </RejectButton>
                  </ActionCell>
                </TableRow>
              ))
            )}
          </tbody>
        </Table>
      </TableContainer>
    </DashboardContainer>
  );
};

export default EmployeeDashboard;
